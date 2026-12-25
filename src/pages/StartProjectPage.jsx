import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Globe,
  Lock,
  ShieldCheck,
  Smartphone,
  Building2,
  TrendingUp,
  X,
} from 'lucide-react';
import { ONBOARDING_PATHS, STUDIO_INFO } from '../data/studioData';
import { saveKickoffOrder, saveProjectInquiry } from '../lib/supabase';

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function StartProjectPage() {
  const [selectedPathId, setSelectedPathId] = useState(ONBOARDING_PATHS[0].id);
  const selectedPath =
    ONBOARDING_PATHS.find((p) => p.id === selectedPathId) || ONBOARDING_PATHS[0];

  const [selectedOption, setSelectedOption] = useState(ONBOARDING_PATHS[0].options[0]);
  const [client, setClient] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [loadingGateway, setLoadingGateway] = useState(false);

  // Preview Razorpay Modal (used automatically when VITE_RAZORPAY_KEY_ID is not yet set)
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewMethod, setPreviewMethod] = useState('upi');
  const [paymentSuccess, setPaymentSuccess] = useState(null);

  const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID?.trim() || '';

  const handleSelectPath = (path) => {
    setSelectedPathId(path.id);
    setSelectedOption(path.options[0]);
  };

  const handlePayClick = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!client.name.trim() || !client.email.trim() || !client.phone.trim()) {
      setFormError('Please fill in your name, email address, and phone/WhatsApp number.');
      return;
    }

    setLoadingGateway(true);
    try {
      // Save the checkout lead immediately so inquiries are never lost if user cancels payment
      await saveProjectInquiry({
        name: client.name,
        email: client.email,
        phone: client.phone,
        company: client.company,
        projectType: selectedPath.title,
        scopeDetail: selectedOption,
        message: client.notes || 'Initiated kickoff checkout',
        source: 'start_project_checkout',
      });
    } catch (err) {
      setLoadingGateway(false);
      setFormError(err?.message || 'Unable to connect to backend. Please try again.');
      return;
    }

    if (!razorpayKey) {
      setLoadingGateway(false);
      setShowPreviewModal(true);
      return;
    }

    const loaded = await loadRazorpayScript();
    setLoadingGateway(false);

    if (!loaded || !window.Razorpay) {
      setFormError('Unable to reach Razorpay Checkout right now. Please try again.');
      return;
    }

    const rzp = new window.Razorpay({
      key: razorpayKey,
      amount: selectedPath.amountInPaise,
      currency: 'INR',
      name: STUDIO_INFO.name,
      description: `${selectedPath.title} — ${selectedOption} (Initial Deposit)`,
      prefill: {
        name: client.name,
        email: client.email,
        contact: client.phone,
      },
      notes: {
        service_path: selectedPath.title,
        selected_scope: selectedOption,
        company: client.company || 'N/A',
        brief: client.notes || 'N/A',
      },
      theme: {
        color: '#0057FF',
      },
      handler: async (response) => {
        try {
          await saveKickoffOrder({
            clientName: client.name,
            clientEmail: client.email,
            clientPhone: client.phone,
            company: client.company,
            notes: client.notes,
            servicePath: selectedPath.title,
            selectedScope: selectedOption,
            depositAmountInr: selectedPath.depositInr,
            paymentMethod: 'razorpay',
            paymentStatus: 'paid',
            razorpayPaymentId: response.razorpay_payment_id,
          });
        } catch (err) {
          setFormError(
            `Payment captured (${response.razorpay_payment_id}), but order sync failed: ${err?.message || 'unknown error'}`
          );
        }
        setPaymentSuccess({
          paymentId: response.razorpay_payment_id,
          mode: 'live',
          amountLabel: selectedPath.depositLabel,
          pathTitle: selectedPath.title,
          scope: selectedOption,
          clientName: client.name,
          clientEmail: client.email,
        });
      },
    });

    rzp.on('payment.failed', (err) => {
      setFormError(
        err?.error?.description || 'Payment was not completed. You can retry anytime.'
      );
    });

    rzp.open();
  };

  const handleCompletePreviewPayment = async () => {
    const fakeId = `pay_demo_${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
    setLoadingGateway(true);
    try {
      await saveKickoffOrder({
        clientName: client.name,
        clientEmail: client.email,
        clientPhone: client.phone,
        company: client.company,
        notes: client.notes,
        servicePath: selectedPath.title,
        selectedScope: selectedOption,
        depositAmountInr: selectedPath.depositInr,
        paymentMethod: previewMethod,
        paymentStatus: 'test_preview',
        razorpayPaymentId: fakeId,
      });
      setShowPreviewModal(false);
      setPaymentSuccess({
        paymentId: fakeId,
        mode: 'preview',
        amountLabel: selectedPath.depositLabel,
        pathTitle: selectedPath.title,
        scope: selectedOption,
        clientName: client.name,
        clientEmail: client.email,
      });
    } catch (err) {
      setFormError(err?.message || 'Failed to save order to Supabase.');
      setShowPreviewModal(false);
    } finally {
      setLoadingGateway(false);
    }
  };

  const whatsappConfirmHref = paymentSuccess
    ? `https://wa.me/${STUDIO_INFO.whatsappPhone}?text=${encodeURIComponent(
        `Hi Blue Brand Studio! I just completed my kickoff deposit (${paymentSuccess.paymentId}) for ${paymentSuccess.pathTitle} — ${paymentSuccess.scope}. Name: ${paymentSuccess.clientName}.`
      )}`
    : '';

  return (
    <main className="bg-white text-[#111111] pt-20 min-h-screen">
      {/* Top Dark Header Band */}
      <section className="bg-[#080808] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-14 md:py-20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/55 hover:text-accent mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent mb-3">
            [ PROJECT KICKOFF &amp; DEPOSIT ]
          </p>
          <h1 className="text-[clamp(2.5rem,6vw,4.8rem)] font-black uppercase tracking-tighter leading-[0.92]">
            START YOUR <span className="text-accent">PROJECT.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/65 leading-relaxed">
            Choose your service path, pick your exact project scope, and lock in your kickoff slot
            with an initial deposit via Razorpay.
          </p>
        </div>
      </section>

      {/* Payment Success Receipt */}
      {paymentSuccess ? (
        <section className="max-w-3xl mx-auto px-6 py-20">
          <div className="border border-black/15 rounded-3xl bg-[#F8FAFC] p-8 sm:p-12 space-y-6 shadow-sm animate-fade-up">
            <div className="inline-flex items-center gap-3 bg-accent/10 text-accent px-4 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-[0.18em]">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {paymentSuccess.mode === 'live'
                  ? 'Razorpay Payment Confirmed'
                  : 'Test Preview Payment Confirmed'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-black">
              Welcome aboard, {paymentSuccess.clientName}.
            </h2>
            <p className="text-black/70 leading-relaxed">
              Your kickoff deposit of <strong>{paymentSuccess.amountLabel}</strong> for{' '}
              <strong>{paymentSuccess.pathTitle}</strong> ({paymentSuccess.scope}) has been
              logged. Our studio team will reach out to <strong>{paymentSuccess.clientEmail}</strong>{' '}
              within 2 business hours to schedule your kickoff call.
            </p>

            <div className="border-y border-black/10 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/45">
                  PAYMENT REFERENCE
                </div>
                <div className="font-mono font-bold mt-1 text-black">
                  {paymentSuccess.paymentId}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/45">
                  SELECTED PATH
                </div>
                <div className="font-bold mt-1 text-black">
                  {paymentSuccess.pathTitle} · {paymentSuccess.scope}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={whatsappConfirmHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] hover:opacity-95 transition-opacity"
              >
                Confirm on WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-black/20 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] hover:bg-black hover:text-white transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </section>
      ) : (
        /* Main 2-Path Selector + Details + Razorpay Summary */
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-20">
          <form
            onSubmit={handlePayClick}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            {/* Left 7 Cols: Path Choice + Scope + Client Info */}
            <div className="lg:col-span-7 space-y-12">
              {/* Step 1: Choose Path */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-accent font-bold">
                    01 / CHOOSE YOUR PATH
                  </h2>
                  <span className="font-mono text-[11px] text-black/45">2 TRACKS AVAILABLE</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {ONBOARDING_PATHS.map((path) => {
                    const active = path.id === selectedPath.id;
                    const Icon = path.id === 'web-design-dev' ? Globe : TrendingUp;
                    return (
                      <button
                        key={path.id}
                        type="button"
                        onClick={() => handleSelectPath(path)}
                        className={`text-left rounded-3xl p-7 border-2 transition-all ${
                          active
                            ? 'bg-[#0a0a0a] text-white border-accent shadow-xl'
                            : 'bg-[#FAFAFA] text-black border-black/10 hover:border-black/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-5">
                          <span
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                              active ? 'bg-accent text-white' : 'bg-white text-accent border border-black/10'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                          <span
                            className={`font-mono text-xs font-bold px-3 py-1 rounded-full ${
                              active
                                ? 'bg-accent text-white'
                                : 'bg-black/5 text-black/65'
                            }`}
                          >
                            {path.depositLabel} Deposit
                          </span>
                        </div>

                        <h3 className="text-xl font-black uppercase tracking-tight">
                          {path.title}
                        </h3>
                        <p
                          className={`mt-2 text-xs leading-relaxed ${
                            active ? 'text-white/65' : 'text-black/60'
                          }`}
                        >
                          {path.depositNote}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Select Specific Scope */}
              <div className="border-t border-black/10 pt-10">
                <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-accent font-bold mb-5">
                  02 / SELECT {selectedPath.optionLabel.toUpperCase()}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedPath.options.map((opt) => {
                    const isPicked = selectedOption === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOption(opt)}
                        className={`flex items-center justify-between px-5 py-4 rounded-2xl border text-left text-sm font-bold transition-all ${
                          isPicked
                            ? 'border-accent bg-accent/5 text-accent'
                            : 'border-black/15 bg-white text-black hover:border-black/35'
                        }`}
                      >
                        <span>{opt}</span>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            isPicked ? 'bg-accent text-white' : 'border border-black/20'
                          }`}
                        >
                          {isPicked && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Your Details */}
              <div className="border-t border-black/10 pt-10 space-y-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-accent font-bold">
                  03 / YOUR DETAILS
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-black/55 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={client.name}
                      onChange={(e) => setClient({ ...client, name: e.target.value })}
                      placeholder="Rohan Sharma"
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-4 py-3.5 text-sm outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-black/55 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={client.email}
                      onChange={(e) => setClient({ ...client, email: e.target.value })}
                      placeholder="rohan@company.com"
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-4 py-3.5 text-sm outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-black/55 mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={client.phone}
                      onChange={(e) => setClient({ ...client, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-4 py-3.5 text-sm outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-black/55 mb-2">
                      Business / Brand Name
                    </label>
                    <input
                      type="text"
                      value={client.company}
                      onChange={(e) => setClient({ ...client, company: e.target.value })}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-4 py-3.5 text-sm outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-black/55 mb-2">
                    Project Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={client.notes}
                    onChange={(e) => setClient({ ...client, notes: e.target.value })}
                    placeholder="Share your goals, reference links, or target launch date..."
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-4 py-3.5 text-sm outline-none resize-none focus:border-accent transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Sticky Razorpay Checkout Summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="bg-[#0a0a0a] text-white rounded-3xl p-7 sm:p-9 border border-white/10 shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                      KICKOFF SUMMARY
                    </span>
                    <h3 className="text-2xl font-black uppercase mt-1">{selectedPath.title}</h3>
                  </div>
                  <span className="font-mono text-xs bg-white/10 px-3 py-1 rounded-full">
                    {selectedPath.number}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between text-white/75">
                    <span>Selected Scope</span>
                    <span className="font-bold text-white text-right">{selectedOption}</span>
                  </div>
                  <div className="flex items-center justify-between text-white/75">
                    <span>Initial Kickoff Deposit</span>
                    <span className="text-2xl font-black text-accent">
                      {selectedPath.depositLabel}
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5 space-y-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-2">
                    INCLUDED IN YOUR KICKOFF
                  </div>
                  {selectedPath.includes.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-xs text-white/80">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {formError && (
                  <div className="rounded-xl bg-red-500/15 border border-red-400/30 px-4 py-3 text-xs text-red-200">
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loadingGateway}
                  className="w-full rounded-full bg-accent text-white py-4 px-6 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black blue-glow-hover transition-all flex items-center justify-center gap-2.5 disabled:opacity-60"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {loadingGateway
                      ? 'Opening Razorpay...'
                      : `Pay ${selectedPath.depositLabel} via Razorpay`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-between pt-2 text-[11px] font-mono text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                    Secured by Razorpay
                  </span>
                  <span>
                    {razorpayKey ? 'Gateway Active' : 'Preview Mode (Add Key in .env)'}
                  </span>
                </div>
              </div>
            </div>
          </form>
        </section>
      )}

      {/* Razorpay Preview Modal rendered into document.body so fixed inset-0 stays centered in viewport */}
      {showPreviewModal &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Razorpay Checkout Preview"
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
          <div className="bg-white text-black rounded-2xl max-w-md w-full overflow-hidden shadow-2xl animate-fade-up">
            {/* Razorpay-themed header */}
            <div className="bg-accent text-white p-6 flex items-start justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/80">
                  RAZORPAY CHECKOUT · TEST PREVIEW
                </div>
                <div className="text-xl font-black mt-1">{STUDIO_INFO.name}</div>
                <div className="text-xs text-white/80 mt-0.5">
                  {selectedPath.title} — {selectedOption}
                </div>
              </div>
              <button
                type="button"
                aria-label="Close payment modal"
                onClick={() => setShowPreviewModal(false)}
                className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between bg-[#F4F6FA] px-4 py-3 rounded-xl">
                <span className="text-xs font-mono uppercase tracking-wider text-black/60">
                  Amount Payable
                </span>
                <span className="text-2xl font-black text-black">
                  {selectedPath.depositLabel}
                </span>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">
                  Choose Payment Method
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'upi', label: 'UPI / QR', Icon: Smartphone },
                    { id: 'card', label: 'Card', Icon: CreditCard },
                    { id: 'netbanking', label: 'Netbanking', Icon: Building2 },
                  ].map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPreviewMethod(id)}
                      className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-bold transition-all ${
                        previewMethod === id
                          ? 'border-accent bg-accent/5 text-accent'
                          : 'border-black/15 text-black/70 hover:border-black/35'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-[11px] text-amber-900 leading-relaxed">
                <strong>Preview Mode:</strong> Add your real <code>VITE_RAZORPAY_KEY_ID</code> in{' '}
                <code>.env</code> to launch the live Razorpay Checkout gateway here.
              </div>

              <button
                type="button"
                onClick={handleCompletePreviewPayment}
                className="w-full rounded-full bg-accent text-white py-3.5 px-6 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-black transition-colors"
              >
                Simulate Success &amp; Pay {selectedPath.depositLabel}
              </button>
            </div>
          </div>
        </div>,
          document.body
        )}
    </main>
  );
}

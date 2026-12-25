import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { saveProjectInquiry } from '../lib/supabase';

const PROJECT_TYPES = ['Web Design & Development', 'Digital Marketing'];

const WEB_TYPES = [
  'Business / Corporate Website',
  'E-Commerce / Online Store',
  'Real Estate & Property',
  'Travel & Hospitality',
  'Portfolio / Personal Brand',
  'SaaS / Web Application',
  'Landing Page / Lead Gen',
];

const MARKETING_CHANNELS = [
  'Meta Ads (Instagram & Facebook)',
  'Google Ads (Search & YouTube)',
  'Meta + Google Ads Combo',
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: 'Web Design & Development',
    detailOption: 'Business / Corporate Website',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleProjectTypeChange = (nextType) => {
    setForm((prev) => ({
      ...prev,
      projectType: nextType,
      detailOption:
        nextType === 'Web Design & Development' ? WEB_TYPES[0] : MARKETING_CHANNELS[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!form.name.trim() || !form.email.trim()) return;

    setSubmitting(true);
    try {
      await saveProjectInquiry({
        name: form.name,
        email: form.email,
        projectType: form.projectType,
        scopeDetail: form.detailOption,
        message: form.message,
        source: 'contact_form',
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to submit inquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="grid grid-cols-1 md:grid-cols-2 border-t border-black/10">
      {/* Left: Black Project Inquiry Form */}
      <div className="bg-[#0a0a0a] px-6 sm:px-10 lg:px-16 py-20 md:py-24 border-b md:border-b-0 md:border-r border-white/10">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
            [ 06. INQUIRE ]
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white mb-10">
            * START A PROJECT.
          </h2>

          {submitted ? (
            <div className="border border-accent/40 bg-[#0d1424] rounded-2xl p-8 space-y-4 animate-fade-up">
              <div className="flex items-center gap-3 text-accent">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] font-bold">
                  Saved to Studio Backend
                </span>
              </div>
              <h3 className="text-2xl font-black uppercase text-white">
                Thanks, {form.name}.
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                We&apos;ve saved your inquiry for{' '}
                <span className="text-white font-medium">
                  {form.projectType} ({form.detailOption})
                </span>
                . Expect a direct response from our senior team at{' '}
                <span className="text-accent">{form.email}</span> within one business day.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    email: '',
                    projectType: 'Web Design & Development',
                    detailOption: WEB_TYPES[0],
                    message: '',
                  });
                }}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white underline underline-offset-4 pt-2"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full bg-transparent border-b border-white/20 focus:border-accent py-3 text-white placeholder:text-white/25 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full bg-transparent border-b border-white/20 focus:border-accent py-3 text-white placeholder:text-white/25 outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mb-2">
                    Project Type
                  </label>
                  <select
                    value={form.projectType}
                    onChange={(e) => handleProjectTypeChange(e.target.value)}
                    className="w-full bg-[#0a0a0a] border-b border-white/20 focus:border-accent py-3 text-white outline-none transition-colors"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#0a0a0a] text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mb-2">
                    {form.projectType === 'Web Design & Development'
                      ? 'Website / Business Type'
                      : 'Marketing Channel'}
                  </label>
                  <select
                    value={form.detailOption}
                    onChange={(e) => setForm({ ...form, detailOption: e.target.value })}
                    className="w-full bg-[#0a0a0a] border-b border-white/20 focus:border-accent py-3 text-white outline-none transition-colors"
                  >
                    {(form.projectType === 'Web Design & Development'
                      ? WEB_TYPES
                      : MARKETING_CHANNELS
                    ).map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0a0a0a] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mb-2">
                  Message
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your website goals, ad targets, and timeline..."
                  className="w-full bg-transparent border-b border-white/20 focus:border-accent py-3 text-white placeholder:text-white/25 outline-none resize-none transition-colors"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-red-500/15 border border-red-400/30 px-4 py-3 text-xs text-red-200">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-accent text-white px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black blue-glow-hover transition-all disabled:opacity-60"
              >
                <span>{submitting ? 'SAVING...' : 'REQUEST A CALLBACK'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Right: Electric Blue Let's Talk Panel */}
      <div className="relative bg-accent text-white px-6 sm:px-10 lg:px-16 py-20 md:py-24 overflow-hidden flex flex-col justify-between min-h-[460px]">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex flex-col justify-center opacity-[0.12] overflow-hidden"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="whitespace-nowrap font-black uppercase text-[5.5rem] sm:text-[7rem] leading-[0.82] tracking-tighter text-black"
            >
              TALK TALK TALK
            </div>
          ))}
        </div>

        <div className="relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/80 mb-3">
            BLUE BRAND STUDIO
          </p>
          <h3 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.88]">
            LET&apos;S
            <br />
            TALK.
          </h3>
        </div>

        <div className="relative z-10 mt-12 bg-black rounded-2xl p-6 sm:p-8 border border-white/15">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55 mb-2">
            OR REACH US DIRECTLY
          </p>
          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="inline-flex items-center gap-2 text-lg sm:text-2xl font-bold text-white hover:text-accent transition-colors break-all"
          >
            <span>{STUDIO_INFO.email}</span>
            <ArrowUpRight className="w-5 h-5 shrink-0" />
          </a>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
            <a
              href={`tel:${STUDIO_INFO.phone.replace(/[^+\d]/g, '')}`}
              className="hover:text-accent transition-colors"
            >
              {STUDIO_INFO.phone}
            </a>
            <span>·</span>
            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappPhone}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#25D366] transition-colors"
            >
              WhatsApp
            </a>
            <span>·</span>
            <span>{STUDIO_INFO.hours}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

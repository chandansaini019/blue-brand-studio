import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Check,
  Compass,
  Layers,
  Quote,
  Zap,
} from 'lucide-react';
import {
  FAQS,
  HOW_WE_WORK,
  IMPACT_METRICS,
  INSIGHTS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
  TRUSTED_BRANDS,
} from '../data/studioData';
import MetricCounter from '../components/MetricCounter';
import ContactSection from '../components/ContactSection';
import Reveal from '../components/Reveal';
import HeroMotionBackdrop from '../components/HeroMotionBackdrop';
import { subscribeNewsletter } from '../lib/supabase';

const HOW_ICONS = [Compass, Layers, Zap];

export default function HomePage() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submittingNewsletter, setSubmittingNewsletter] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribedMsg, setSubscribedMsg] = useState('');

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const prevTestimonial = () =>
    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextTestimonial = () =>
    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    setNewsletterError('');
    if (!newsletterEmail.trim()) return;

    setSubmittingNewsletter(true);
    try {
      const { alreadySubscribed } = await subscribeNewsletter({
        email: newsletterEmail,
        source: 'homepage_newsletter',
      });
      setSubscribedMsg(
        alreadySubscribed
          ? "You're already subscribed to Blue Brand Studio dispatches."
          : "You're subscribed to Blue Brand Studio dispatches."
      );
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterError(err?.message || 'Could not subscribe right now. Please try again.');
    } finally {
      setSubmittingNewsletter(false);
    }
  };

  return (
    <main className="bg-white text-[#111111]">
      {/* 1. HERO (CENTERED BRUTALIST EDITORIAL + ANIMATED COBALT MOTION REEL) */}
      <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-[#05070c] text-white">
        <HeroMotionBackdrop />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center flex flex-col items-center animate-fade-up">
          <h1 className="text-[clamp(3.1rem,8.4vw,7.4rem)] font-black uppercase tracking-tighter leading-[0.9] text-white select-none">
            <span className="inline-block px-1">WE</span>{' '}
            <span className="inline-block bg-accent/25 px-2">BRING</span>{' '}
            <span className="inline-block bg-accent/25 px-2">YOUR</span>
            <br />
            <span className="inline-block bg-accent/25 px-2">BRAND</span>{' '}
            <span className="inline-block px-1">INTO</span>{' '}
            <span className="text-accent">FOCUS.</span>
          </h1>

          <p className="mt-8 max-w-3xl font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-white/80 leading-relaxed">
            BLUE BRAND STUDIO IS A MODERN DIGITAL STUDIO. WE EMPOWER AMBITIOUS BUSINESSES WITH
            HIGH-CONVERTING WEB DESIGN, SCALABLE DEVELOPMENT, AND PERFORMANCE MARKETING TO
            ACCELERATE MEASURABLE GROWTH.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              to="/start-project"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-accent text-white px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black blue-glow-hover transition-all group"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-black/35 backdrop-blur-sm border border-white/25 text-white px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:border-white hover:bg-white/10 transition-all"
            >
              VIEW OUR WORK
            </a>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY STRIP (CLEAN WHITE) */}
      <section className="bg-white text-black border-b border-black/10 py-12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-black/45 text-center mb-7">
            TRUSTED BY AMBITIOUS TEAMS
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5 items-center">
            {TRUSTED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="flex flex-col items-center justify-center py-4 px-3 rounded-xl border border-black/10 bg-[#FAFAFA] hover:border-accent hover:bg-white transition-all"
              >
                <span className="text-base font-black tracking-tight text-black/85">
                  {brand.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/45 mt-1">
                  {brand.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL STATEMENT + ABOUT (WHITE INTRO -> BLUE/DARK 50/50 SPLIT) */}
      <section id="about" className="bg-white text-black">
        {/* Reference-inspired Editorial Inline Pill Statement */}
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-24 text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.6rem] font-medium tracking-tight leading-[1.2] text-black">
              Take the step and elevate{' '}
              <span className="inline-block align-middle w-20 sm:w-28 h-9 sm:h-11 rounded-full overflow-hidden mx-1 border border-black/15 shadow-sm animate-pill-a hover:scale-110 hover:border-accent hover:shadow-md transition-all duration-300 cursor-pointer">
                <img
                  src="/assets/work-web.jpg"
                  alt="Web interface showcase"
                  className="w-full h-full object-cover animate-pill-img"
                />
              </span>{' '}
              your brand{' '}
              <span className="inline-block align-middle w-20 sm:w-28 h-9 sm:h-11 rounded-full overflow-hidden mx-1 border border-black/15 shadow-sm animate-pill-b hover:scale-110 hover:border-accent hover:shadow-md transition-all duration-300 cursor-pointer">
                <img
                  src="/assets/work-marketing.jpg"
                  alt="Growth analytics"
                  className="w-full h-full object-cover animate-pill-img"
                />
              </span>{' '}
              into focus.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-black/55 max-w-xl mx-auto">
              Design changes perception. Fast engineering and disciplined marketing turn that
              attention into compounding revenue.
            </p>
          </Reveal>
        </div>

        {/* 50/50 Split Who We Are */}
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[560px]">
          {/* Left: Electric Blue Manifesto */}
          <div className="bg-accent text-white px-6 sm:px-10 lg:px-16 py-16 md:py-24 flex flex-col justify-between">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/80 mb-6">
                [ 01. WHO WE ARE ]
              </p>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-[1.02]">
                A MODERN DIGITAL STUDIO COMBINING SHARPER BRANDING, FAST WEB ENGINEERING, AND
                MEASURABLE GROWTH MARKETING.
              </h3>
            </Reveal>

            <div className="mt-12 pt-8 border-t border-white/25 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em]">
              <span>BLUE BRAND STUDIO</span>
              <span>DEHRADUN · INDIA</span>
            </div>
          </div>

          {/* Right: Crisp White Architectural Stats & Proof Panel */}
          <div className="bg-[#F6F8FB] text-black px-6 sm:px-10 lg:px-16 py-16 md:py-24 flex flex-col justify-between border-t md:border-t-0 md:border-l border-black/10">
            <Reveal delay={100}>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent font-bold mb-4">
                BUILT FOR OUTCOMES
              </p>
              <h3 className="text-3xl sm:text-5xl font-black tracking-tighter leading-[0.95] text-black">
                Design brings them in.
                <br />
                <span className="text-black/45">Strategy keeps them converting.</span>
              </h3>
            </Reveal>

            <div className="mt-10 grid grid-cols-3 gap-4 pt-8 border-t border-black/10">
              <div>
                <div className="text-3xl sm:text-4xl font-black tracking-tighter text-black">
                  98%
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-black/55">
                  Client Retention
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black tracking-tighter text-accent">
                  45+
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-black/55">
                  Projects Live
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black tracking-tighter text-black">
                  3.1x
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-black/55">
                  Average ROAS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES (DARK CONTRAST BAND — NO AI AGENTS) */}
      <section id="services" className="relative bg-[#0a0a0a] text-white py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent mb-3">
                  [ 02. WHAT WE DO ]
                </p>
                <h2 className="text-[clamp(3.2rem,8vw,6.5rem)] font-black uppercase tracking-tighter leading-[0.88] text-white">
                  SERVICES
                </h2>
              </div>
              <p className="max-w-sm text-sm text-white/60 leading-relaxed">
                Focused digital capabilities designed to build authority online and convert
                attention into qualified demand.
              </p>
            </div>
          </Reveal>

          <div className="border-t border-white/15">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 70}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-10 border-b border-white/15 hover:bg-white/[0.03] px-2 sm:px-4 transition-colors"
                >
                  <div className="lg:col-span-1 font-mono text-sm text-accent font-bold">
                    {service.number}
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter text-white group-hover:text-accent group-hover:translate-x-1 transition-all">
                      {service.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-4 text-sm text-white/60 leading-relaxed">
                    {service.shortDesc}
                  </div>
                  <div className="lg:col-span-3 flex flex-wrap items-center lg:justify-end gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full border border-white/15 text-white/75 group-hover:border-accent/50 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="ml-2 w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-accent group-hover:border-accent transition-all">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK (CRISP WHITE SURFACE WITH ROUNDED VISUAL CARDS) */}
      <section id="work" className="bg-white text-black py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-black/45 mb-4">
                  Selected Work — ( 04 )
                </p>
                <h2 className="text-[clamp(3.2rem,8vw,6.8rem)] font-black uppercase tracking-tighter leading-[0.88] text-black">
                  SELECTED <span className="text-accent">WORK.</span>
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <p className="max-w-xs text-sm text-black/60 leading-relaxed">
                  Websites, brand systems, and performance campaigns shipped for growth-focused
                  teams.
                </p>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2.5 rounded-full border border-black/20 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-black hover:bg-black hover:text-white transition-all shrink-0"
                >
                  View All Projects
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 90}>
                <Link
                  to={`/work/${project.slug}`}
                  className="group block bg-[#FAFAFA] border border-black/10 rounded-3xl overflow-hidden hover:border-accent/60 hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm text-black px-3 py-1 rounded-full font-mono text-xs font-bold shadow-sm">
                      {project.number}
                    </div>
                    <div className="absolute bottom-5 right-5 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg group-hover:bg-accent group-hover:text-white group-hover:scale-110 transition-all">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-7 sm:p-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent font-bold mb-2">
                      {project.category}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm text-black/65 leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. IMPACT METRICS BAND (ELECTRIC BLUE) */}
      <section className="bg-accent text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/20">
          {IMPACT_METRICS.map((metric) => (
            <MetricCounter
              key={metric.label}
              target={metric.target}
              suffix={metric.suffix}
              decimals={metric.decimals || 0}
              label={metric.label}
            />
          ))}
        </div>
      </section>

      {/* 7. HOW WE WORK (LIGHT ARCHITECTURAL SURFACE — 3 CLEAN FEATURE CARDS) */}
      <section className="bg-[#F6F8FB] text-black py-24 md:py-32 architectural-grid-light">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent font-bold mb-3">
              [ 04. HOW WE WORK ]
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
              <h2 className="lg:col-span-7 text-[clamp(3rem,7vw,5.8rem)] font-black uppercase tracking-tighter leading-[0.88]">
                BUILT FOR <span className="text-accent">VELOCITY.</span>
              </h2>
              <p className="lg:col-span-5 font-mono text-xs uppercase tracking-[0.18em] text-black/60 leading-relaxed">
                WE DON&apos;T JUST SHIP WEBSITES. WE ARCHITECT DIGITAL GROWTH SYSTEMS DESIGNED TO
                WIN MARKETS WITH SPEED, PRECISION, AND CLARITY.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_WE_WORK.map((step, idx) => {
              const Icon = HOW_ICONS[idx % HOW_ICONS.length];
              return (
                <Reveal key={step.number} delay={idx * 90}>
                  <div className="h-full rounded-3xl border border-black/10 bg-white p-8 sm:p-10 hover:border-accent/60 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                      <span className="w-11 h-11 rounded-2xl bg-[#F2F5FA] text-accent flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs text-black/35 font-bold">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-black">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm text-black/65 leading-relaxed">{step.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS (DARK CONTRAST BAND) */}
      <section className="bg-[#0a0a0a] text-white py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent mb-3 font-bold">
                  [ 05. TESTIMONIALS ]
                </p>
                <h2 className="text-[clamp(3rem,7.5vw,6.8rem)] font-black uppercase tracking-tighter leading-[0.88]">
                  PROVEN RESULTS.
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  aria-label="Previous testimonial"
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-white transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>

          <div
            key={testimonialIdx}
            className="border-t border-white/15 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-up"
          >
            <div className="lg:col-span-2">
              <Quote className="w-12 h-12 text-accent" />
            </div>
            <div className="lg:col-span-10">
              <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-snug text-white">
                {currentTestimonial.quote}
              </blockquote>
              <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="font-black uppercase tracking-tight text-base">
                    {currentTestimonial.author}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 mt-0.5">
                    {currentTestimonial.role}
                  </div>
                </div>
                <div className="font-mono text-xs text-white/45">
                  0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SCROLLING BLUE MARQUEE */}
      <div className="bg-accent text-white py-4 overflow-hidden">
        <div className="flex w-max animate-marquee marquee-track">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span
              key={idx}
              className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.25em] whitespace-nowrap px-6"
            >
              RESULTS SPEAK LOUDER THAN WORDS • WEB DESIGN &amp; DEV • DIGITAL MARKETING • PROVEN ROI •
            </span>
          ))}
        </div>
      </div>

      {/* 10. INSIGHTS / ON OUR MIND (CRISP WHITE) */}
      <section id="insights" className="bg-white text-black py-24 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
              <a
                href="#newsletter"
                className="inline-flex items-center justify-center rounded-full bg-black text-white px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-accent transition-colors w-fit"
              >
                SUBSCRIBE NOW
              </a>
              <h2 className="text-[clamp(2.8rem,6.5vw,5.2rem)] font-black uppercase tracking-tighter leading-[0.88] text-left sm:text-right">
                ON OUR MIND.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INSIGHTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 90}>
                <Link
                  to={`/insights/${post.slug}`}
                  className="group block bg-[#FAFAFA] border border-black/10 rounded-3xl overflow-hidden hover:border-accent hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-black/55 mb-3">
                      <span className="text-accent font-bold">{post.label}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-2xl font-black tracking-tight text-black group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm text-black/65 leading-relaxed">{post.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER BANNER (ELECTRIC BLUE) */}
      <section id="newsletter" className="bg-accent text-white py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter leading-[0.9]">
              STAY SHARP.
            </h2>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-white/85">
              PRACTICAL NOTES ON WEB DESIGN, CONVERSION &amp; DIGITAL GROWTH. NO SPAM.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribedMsg ? (
              <div className="flex items-center gap-3 rounded-full bg-black/25 border border-white/25 px-6 py-4 font-mono text-xs uppercase tracking-[0.18em]">
                <Check className="w-4 h-4 shrink-0" />
                <span>{subscribedMsg}</span>
              </div>
            ) : (
              <div className="space-y-3">
                <form
                  onSubmit={handleNewsletter}
                  className="flex flex-col sm:flex-row rounded-2xl sm:rounded-full overflow-hidden border border-white/30 bg-black/15"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="ENTER YOUR EMAIL"
                    className="flex-1 bg-transparent px-6 py-4 text-sm text-white placeholder:text-white/65 font-mono uppercase tracking-[0.14em] outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submittingNewsletter}
                    className="bg-black text-white px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors disabled:opacity-60"
                  >
                    {submittingNewsletter ? 'Saving...' : 'Subscribe'}
                  </button>
                </form>
                {newsletterError && (
                  <p className="font-mono text-xs text-red-100">{newsletterError}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 12. FAQ ACCORDION (CLEAN WHITE WITH SMOOTH GRID EXPAND ANIMATION) */}
      <section className="bg-white text-black py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent font-bold mb-3">
                [ CLEAR THE NOISE ]
              </p>
              <h2 className="text-[clamp(3.2rem,8vw,6.5rem)] font-black uppercase tracking-tighter leading-[0.88]">
                FAQ.
              </h2>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-black/60">
                EVERYTHING YOU NEED TO KNOW BEFORE WE START.
              </p>
            </div>
          </Reveal>

          <div className="border-t border-black/15">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-black/15">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-7 flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="text-xl sm:text-2xl font-bold tracking-tight group-hover:text-accent transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-accent' : 'text-black/50'
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 pb-7' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden pr-10 text-base text-black/70 leading-relaxed max-w-3xl">
                      {item.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. CONTACT & LET'S TALK */}
      <ContactSection />
    </main>
  );
}

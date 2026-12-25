import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import ContactSection from '../components/ContactSection';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <main className="bg-[#080808] text-white pt-20 animate-fade-up">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-24">
        <Link
          to="/#services"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/55 hover:text-accent mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </Link>

        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent mb-3">
          [ SERVICE {service.number} · {service.title} ]
        </p>
        <h1 className="text-[clamp(2.8rem,7.5vw,6.2rem)] font-black uppercase tracking-tighter leading-[0.88] max-w-5xl">
          {service.heroHeadline}
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed">
          {service.heroSub}
        </p>

        {/* Stats Row */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-accent">
          {service.stats.map((stat) => (
            <div key={stat.label} className="p-8">
              <div className="text-4xl sm:text-5xl font-black tracking-tighter">{stat.value}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Capabilities */}
        <div className="mt-20">
          <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-white/50 mb-8">
            CORE CAPABILITIES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.capabilities.map((cap) => (
              <div
                key={cap.code}
                className="border border-white/10 bg-[#101010] p-8 hover:border-accent/50 transition-colors"
              >
                <span className="font-mono text-xs text-accent font-bold">[ {cap.code} ]</span>
                <h3 className="mt-3 text-2xl font-black uppercase tracking-tight">{cap.title}</h3>
                <p className="mt-3 text-sm text-white/65 leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables */}
        <div className="mt-16 border border-white/10 bg-[#111111] p-8 sm:p-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-6">
            WHAT YOU RECEIVE
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.deliverables.map((item) => (
              <div key={item} className="flex items-center gap-3 text-base font-medium">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Other Services */}
        <div className="mt-20 pt-14 border-t border-white/10">
          <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-white/50 mb-6">
            EXPLORE OTHER CAPABILITIES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="group border border-white/10 bg-[#0e0e0e] p-6 flex items-center justify-between hover:border-accent transition-colors"
              >
                <div>
                  <span className="font-mono text-xs text-accent">{s.number}</span>
                  <div className="font-black uppercase text-lg mt-1 group-hover:text-accent transition-colors">
                    {s.title}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}

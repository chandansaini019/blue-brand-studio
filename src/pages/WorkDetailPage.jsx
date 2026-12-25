import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import ContactSection from '../components/ContactSection';

export default function WorkDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];
  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <main className="bg-[#0b0b0b] text-white pt-20 animate-fade-up">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-20">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/55 hover:text-accent mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          All Projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent mb-3">
              CASE STUDY — {project.category}
            </p>
            <h1 className="text-[clamp(2.8rem,7vw,5.8rem)] font-black uppercase tracking-tighter leading-[0.9]">
              {project.title}
            </h1>
            <p className="mt-5 text-lg text-white/70 max-w-2xl leading-relaxed">
              {project.summary}
            </p>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-accent text-white px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-all"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="lg:col-span-4 border border-white/10 bg-[#121212] p-6 space-y-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                CLIENT
              </div>
              <div className="font-bold mt-1">{project.client}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                TIMELINE
              </div>
              <div className="font-bold mt-1">{project.timeline}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-2">
                DELIVERABLES
              </div>
              <ul className="space-y-1.5 text-sm text-white/80">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 mb-14 aspect-[16/9] max-h-[560px] bg-black">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Metrics band */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-accent p-8">
              <div className="text-4xl sm:text-5xl font-black tracking-tighter">{m.value}</div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/85">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Narrative breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-14">
          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              01 / THE CHALLENGE
            </h2>
            <p className="text-white/75 leading-relaxed">{project.challenge}</p>
          </div>
          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              02 / THE EXECUTION
            </h2>
            <p className="text-white/75 leading-relaxed">{project.solution}</p>
          </div>
          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              03 / THE OUTCOME
            </h2>
            <p className="text-white/75 leading-relaxed">{project.outcome}</p>
          </div>
        </div>

        {/* More case studies */}
        <div className="mt-24 pt-14 border-t border-white/10">
          <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-white/50 mb-8">
            MORE SELECTED WORK
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                to={`/work/${item.slug}`}
                className="group flex items-center justify-between border border-white/10 bg-[#121212] p-6 hover:border-accent transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    {item.category}
                  </span>
                  <h4 className="text-2xl font-black uppercase mt-1 group-hover:text-accent transition-colors">
                    {item.title}
                  </h4>
                </div>
                <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-accent shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}

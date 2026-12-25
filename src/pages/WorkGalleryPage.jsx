import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import ContactSection from '../components/ContactSection';

const FILTERS = ['All', 'Web Design & Dev', 'Digital Marketing', 'Brand Identity'];

export default function WorkGalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <main className="bg-[#0b0b0b] text-white pt-20 animate-fade-up">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/55 hover:text-accent mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent mb-3">
              PORTFOLIO ARCHIVE — ( 0{PROJECTS.length} )
            </p>
            <h1 className="text-[clamp(3rem,7.5vw,6rem)] font-black uppercase tracking-tighter leading-[0.9]">
              THE GALLERY OF <span className="text-accent">IMPACT.</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                  activeFilter === filter
                    ? 'bg-accent border-accent text-white'
                    : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              className="group bg-[#121212] border border-white/10 rounded-2xl overflow-hidden hover:border-accent/60 transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-black/80 border border-white/15 px-3 py-1 font-mono text-[11px]">
                  {project.number}
                </span>
                <span className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div className="p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-2">
                  {project.category}
                </p>
                <h2 className="text-2xl font-black uppercase tracking-tight group-hover:text-accent transition-colors">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm text-white/60 leading-relaxed">{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ContactSection />
    </main>
  );
}

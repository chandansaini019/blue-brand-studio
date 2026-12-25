import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { INSIGHTS } from '../data/studioData';
import ContactSection from '../components/ContactSection';

export default function InsightDetailPage() {
  const { slug } = useParams();
  const post = INSIGHTS.find((i) => i.slug === slug) || INSIGHTS[0];

  return (
    <main className="bg-[#f0f0f0] text-black pt-20 animate-fade-up">
      <article className="max-w-4xl mx-auto px-6 md:px-10 py-20">
        <Link
          to="/#insights"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-black/60 hover:text-accent mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Insights
        </Link>

        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-black/60 mb-4">
          <span className="text-accent font-bold">{post.label}</span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter leading-[0.95] text-black">
          {post.title}
        </h1>

        <p className="mt-6 text-xl text-black/70 leading-relaxed">{post.excerpt}</p>

        <div className="my-10 aspect-[16/9] overflow-hidden bg-black border border-black/15">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6 text-lg text-black/80 leading-relaxed">
          {post.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>

      <ContactSection />
    </main>
  );
}

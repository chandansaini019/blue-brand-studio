import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#0b0b0b] text-white pt-20 animate-fade-up">
      <div className="max-w-3xl mx-auto px-6 py-24 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/55 hover:text-accent mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter">
          PRIVACY POLICY
        </h1>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
          {STUDIO_INFO.name} · Effective 2026
        </p>

        <div className="space-y-5 text-white/75 leading-relaxed pt-4">
          <p>
            Blue Brand Studio respects your privacy. Information submitted through our project
            inquiry or newsletter forms—such as your name, email address, and project notes—is
            used solely to respond to your request or deliver studio updates.
          </p>
          <p>
            We never sell or rent contact details to third parties. For questions or data removal
            requests, email us directly at{' '}
            <a href={`mailto:${STUDIO_INFO.email}`} className="text-accent underline">
              {STUDIO_INFO.email}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

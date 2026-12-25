import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studioData';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashClick = (e, hash) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/' + hash);
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-20">
        {/* 12-col grid balanced cleanly so Connect email never overlaps Location */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-3 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="text-2xl font-black tracking-tight lowercase">
                blue<span className="text-accent">.</span>brand
              </span>
            </Link>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45 leading-relaxed max-w-xs">
              Web Design, Engineering &amp; Performance Marketing Studio.
            </p>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleHashClick(e, '#about')}
                  className="hover:text-accent transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#services"
                  onClick={(e) => handleHashClick(e, '#services')}
                  className="hover:text-accent transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <Link to="/work" className="hover:text-accent transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <a
                  href="/#insights"
                  onClick={(e) => handleHashClick(e, '#insights')}
                  className="hover:text-accent transition-colors"
                >
                  Insights
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleHashClick(e, '#contact')}
                  className="hover:text-accent transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/services/web-design-dev" className="hover:text-accent transition-colors">
                  Web Design &amp; Dev
                </Link>
              </li>
              <li>
                <Link to="/services/digital-marketing" className="hover:text-accent transition-colors">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/services/brand-identity" className="hover:text-accent transition-colors">
                  Brand Identity
                </Link>
              </li>
              <li>
                <Link to="/services/digital-strategy" className="hover:text-accent transition-colors">
                  Digital Strategy
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 md:col-span-3 space-y-4 min-w-0">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="hover:text-accent transition-colors break-all"
                >
                  {STUDIO_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${STUDIO_INFO.phone.replace(/[^+\d]/g, '')}`}
                  className="hover:text-accent transition-colors"
                >
                  {STUDIO_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappPhone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  WhatsApp: {STUDIO_INFO.phone}
                </a>
              </li>
              <li className="pt-1 flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider text-white/55">
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={STUDIO_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 md:col-span-2 space-y-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Studio
            </h4>
            <p className="text-sm text-white/65 leading-relaxed">
              {STUDIO_INFO.locationLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:pr-20 text-xs text-white/45 font-mono uppercase tracking-[0.15em]">
          <span>{STUDIO_INFO.copyright}</span>
          <Link to="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

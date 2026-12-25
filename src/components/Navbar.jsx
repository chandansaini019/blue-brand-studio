import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'ABOUT', hash: '#about' },
  { label: 'SERVICES', hash: '#services' },
  { label: 'WORK', hash: '#work' },
  { label: 'INSIGHTS', hash: '#insights' },
  { label: 'CONTACT', hash: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, hash) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 text-black backdrop-blur-md border-b border-black/10 shadow-sm'
          : 'bg-black/40 text-white backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between h-20 px-6 md:px-12">
        {/* Wordmark */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent group-hover:scale-125 transition-transform" />
          <span className="text-xl md:text-2xl font-black tracking-tight lowercase">
            blue<span className="text-accent">.</span>brand
          </span>
          <span
            className={`hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.22em] ml-1 ${
              scrolled ? 'text-black/45' : 'text-white/45'
            }`}
          >
            STUDIO
          </span>
        </Link>

        {/* Desktop links */}
        {!scrolled && (
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={`/${item.hash}`}
                onClick={(e) => handleNavClick(e, item.hash)}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {!scrolled && (
            <Link
              to="/start-project"
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-white text-black pl-5 pr-1.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] hover:bg-accent hover:text-white transition-all group"
            >
              <span>Start Project</span>
              <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-white group-hover:text-accent transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          )}

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`${
              scrolled ? 'flex' : 'flex lg:hidden'
            } items-center justify-center w-11 h-11 rounded-full border transition-colors ${
              scrolled
                ? 'border-black/15 text-black hover:bg-black hover:text-white'
                : 'border-white/20 text-white hover:bg-accent hover:border-accent'
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable drawer */}
      {menuOpen && (
        <div
          className={`border-t transition-colors ${
            scrolled
              ? 'bg-white text-black border-black/10'
              : 'bg-[#0a0a0a] text-white border-white/10'
          }`}
        >
          <div className="max-w-[1440px] mx-auto flex flex-col">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.label}
                href={`/${item.hash}`}
                onClick={(e) => handleNavClick(e, item.hash)}
                className={`flex items-center justify-between px-6 md:px-12 py-4 border-b font-mono text-xs uppercase tracking-[0.22em] transition-colors ${
                  scrolled
                    ? 'border-black/10 hover:bg-black/5'
                    : 'border-white/10 hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
                <span className="opacity-40">0{idx + 1}</span>
              </a>
            ))}
            <Link
              to="/work"
              className={`flex items-center justify-between px-6 md:px-12 py-4 border-b font-mono text-xs uppercase tracking-[0.22em] transition-colors ${
                scrolled
                  ? 'border-black/10 hover:bg-black/5'
                  : 'border-white/10 hover:bg-white/5'
              }`}
            >
              <span>ALL PROJECTS</span>
              <span className="text-accent">↗</span>
            </Link>
            <div className="p-6 md:px-12">
              <Link
                to="/start-project"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-3 rounded-full px-6 py-4 bg-accent text-white font-mono text-xs font-bold uppercase tracking-[0.2em] hover:opacity-95 transition-opacity"
              >
                START PROJECT
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

import { Link } from 'react-router-dom';
import { BrandMark } from '../common/index.js';

const PLATFORM_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Events', to: '/events' },
  { label: 'Sign In', to: '/login' },
  { label: 'Create Account', to: '/register' },
  { label: 'UI Kit', to: '/ui-kit' },
];

const CATEGORY_LINKS = [
  { label: 'Concerts & Music', to: '/events?category=concert' },
  { label: 'Hackathons', to: '/events?category=hackathon' },
  { label: 'College Festivals', to: '/events?category=college' },
  { label: 'Workshops', to: '/events?category=workshop' },
  { label: 'Sports Events', to: '/events?category=sports' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#303030] bg-[#101010] text-[#A3A3A3]">
      {/* Very subtle ambient neon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[38rem] -translate-x-1/2 rounded-full bg-[#B6FF00]/[0.04] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <BrandMark size="md" inverted />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A3A3A3]">
              A modern public event discovery and ticket booking platform built for college fests,
              hackathons, live concerts, workshops, and stadium nights.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#171717] px-3 py-1 font-mono text-[11px] text-[#B6FF00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00] shadow-[0_0_8px_rgba(182,255,0,0.85)]" />
              Black + Neon · Demo Data Ready
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-[0.1em] text-white uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[#A3A3A3] transition-colors hover:text-[#B6FF00]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-[0.1em] text-white uppercase">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[#A3A3A3] transition-colors hover:text-[#00E5FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-[0.1em] text-white uppercase">
              Built With
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A3A3A3]">
              <li>React &amp; Vite</li>
              <li>Tailwind CSS</li>
              <li>Node &amp; Express</li>
              <li>MongoDB &amp; Mongoose</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#303030] pt-6 text-xs text-[#A3A3A3] sm:flex-row sm:items-center">
          <p>&copy; {year} Eventra. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#A3A3A3]/80">
            Designed for live moments · API-ready frontend
          </p>
        </div>
      </div>
    </footer>
  );
}

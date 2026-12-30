import { ShieldCheck, Ticket, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../common/index.js';

const SIDE_NOTES = [
  { icon: Ticket, text: 'Digital ticket-stub passes & instant check-in' },
  { icon: Zap, text: 'Dedicated dashboards for every Eventra role' },
  { icon: ShieldCheck, text: 'JWT authentication with server-side role checks' },
];

export default function AuthLayout({ badge, title, subtitle, children, footer }) {
  return (
    <div className="eventra-hero-wash relative min-h-[calc(100vh-4rem)] bg-[#080808] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="eventra-grid-pattern pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]" />

      <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-[#303030] bg-[#171717] shadow-[var(--shadow-card)] lg:grid-cols-12">
        {/* Left atmosphere panel */}
        <div className="hidden flex-col justify-between border-r border-[#303030] bg-[#101010] p-10 lg:col-span-5 lg:flex">
          <div>
            <Link to="/" className="inline-block">
              <BrandMark size="md" />
            </Link>

            <h2 className="font-display mt-10 text-3xl leading-tight font-bold tracking-[-0.03em] text-white">
              Your backstage pass to <span className="text-[#B6FF00]">every live event.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
              Sign in or create an Eventra account to access your personalized workspace.
            </p>
          </div>

          <div className="mt-10 space-y-4 border-t border-[#303030] pt-6">
            {SIDE_NOTES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-start gap-3 text-xs text-[#A3A3A3]">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#303030] bg-[#171717] text-[#B6FF00]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right form panel */}
        <div className="p-6 sm:p-10 lg:col-span-7">
          {badge && (
            <span className="inline-flex items-center rounded-full border border-[#B6FF00]/30 bg-[#B6FF00]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#B6FF00] uppercase">
              {badge}
            </span>
          )}

          <h1 className="font-display mt-3 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
            {title}
          </h1>
          {subtitle && <p className="mt-1.5 text-sm text-[#A3A3A3]">{subtitle}</p>}

          <div className="mt-7">{children}</div>

          {footer && (
            <div className="mt-7 border-t border-[#303030] pt-5 text-center text-xs text-[#A3A3A3]">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

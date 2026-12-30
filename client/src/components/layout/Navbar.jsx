import { Menu, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BrandMark, Button } from '../common/index.js';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Events', to: '/events', end: true },
  { label: 'College', to: '/events?college=true', isQuery: true },
  { label: 'UI Kit', to: '/ui-kit', end: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#303030] bg-[#080808]/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="rounded-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B6FF00]/25"
        >
          <BrandMark size="md" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) =>
            item.isQuery ? (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-lg border border-transparent px-3.5 py-2 text-sm font-medium text-[#A3A3A3] transition-colors hover:bg-[#171717] hover:text-white"
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'border border-[#B6FF00]/30 bg-[#B6FF00]/10 text-[#B6FF00]'
                      : 'border border-transparent text-[#A3A3A3] hover:bg-[#171717] hover:text-white',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Button
            variant="secondary"
            size="sm"
            disabled
            title="Authentication will be wired in the next phase"
          >
            Sign in
          </Button>
          <Link
            to="/organizer/register"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#B6FF00] bg-[#B6FF00] px-3.5 text-xs font-semibold text-[#080808] transition-all duration-200 hover:bg-[#C6FF33] hover:shadow-[var(--shadow-glow-lime)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B6FF00]/35"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Host Event
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#171717] text-white transition hover:border-[#B6FF00]/50 hover:text-[#B6FF00] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#303030] bg-[#101010] px-4 pt-3 pb-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) =>
              item.isQuery ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#A3A3A3] transition-colors hover:bg-[#171717] hover:text-white"
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    [
                      'rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'border border-[#B6FF00]/30 bg-[#B6FF00]/10 text-[#B6FF00]'
                        : 'text-[#A3A3A3] hover:bg-[#171717] hover:text-white',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-[#303030] pt-4">
            <Button
              variant="secondary"
              size="md"
              fullWidth
              disabled
              title="Authentication will be wired in the next phase"
            >
              Sign in
            </Button>
            <Link
              to="/organizer/register"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-xl border border-[#B6FF00] bg-[#B6FF00] px-4.5 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#C6FF33]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Host Event
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

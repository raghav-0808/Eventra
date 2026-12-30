import { LayoutDashboard, LogOut, Menu, Plus, UserCircle2, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { ROLE_BADGE_TONES, getDashboardPath, getRoleLabel } from '../../utils/roles.js';
import { Badge, BrandMark, Button } from '../common/index.js';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Events', to: '/events', end: true },
  { label: 'College', to: '/events?college=true', isQuery: true },
  { label: 'UI Kit', to: '/ui-kit', end: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath = user ? getDashboardPath(user.role) : '/';

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login');
  };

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

          {isAuthenticated && (
            <NavLink
              to={dashboardPath}
              className={({ isActive }) =>
                [
                  'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'border border-[#B6FF00]/30 bg-[#B6FF00]/10 text-[#B6FF00]'
                    : 'border border-transparent text-[#A3A3A3] hover:bg-[#171717] hover:text-white',
                ].join(' ')
              }
            >
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              Dashboard
            </NavLink>
          )}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          {isAuthenticated ? (
            <>
              <Badge tone={ROLE_BADGE_TONES[user.role] ?? 'neutral'} dot>
                {getRoleLabel(user.role)}
              </Badge>
              <Link
                to="/profile"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#303030] bg-[#171717] px-3 text-xs font-medium text-white transition hover:border-[#B6FF00]/55 hover:text-[#B6FF00]"
              >
                <UserCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {user.name?.split(' ')[0] || 'Profile'}
              </Link>
              <Button variant="ghost" size="sm" leftIcon={LogOut} onClick={handleLogout}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-[#303030] bg-[#202020] px-3.5 text-xs font-medium text-white transition-all duration-200 hover:border-[#B6FF00]/55 hover:text-[#B6FF00]"
              >
                Sign in
              </Link>
              <Link
                to="/register?role=organizer"
                className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#B6FF00] bg-[#B6FF00] px-3.5 text-xs font-semibold text-[#080808] transition-all duration-200 hover:bg-[#C6FF33] hover:shadow-[var(--shadow-glow-lime)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B6FF00]/35"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Host Event
              </Link>
            </>
          )}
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

            {isAuthenticated && (
              <>
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#B6FF00] transition-colors hover:bg-[#171717]"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  {getRoleLabel(user.role)} Dashboard
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#A3A3A3] transition-colors hover:bg-[#171717] hover:text-white"
                >
                  <UserCircle2 className="h-4 w-4" aria-hidden="true" />
                  Profile
                </Link>
              </>
            )}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-[#303030] pt-4">
            {isAuthenticated ? (
              <Button
                variant="secondary"
                size="md"
                fullWidth
                leftIcon={LogOut}
                onClick={handleLogout}
              >
                Sign out
              </Button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10.5 w-full items-center justify-center rounded-xl border border-[#303030] bg-[#202020] px-4.5 text-sm font-medium text-white transition hover:border-[#B6FF00]/55"
                >
                  Sign in
                </Link>
                <Link
                  to="/register?role=organizer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-xl border border-[#B6FF00] bg-[#B6FF00] px-4.5 text-sm font-semibold text-[#080808] transition hover:bg-[#C6FF33]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Host Event
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

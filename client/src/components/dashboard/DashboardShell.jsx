import { LogOut, UserCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { ROLE_BADGE_TONES, getRoleLabel } from '../../utils/roles.js';
import { Badge, Button } from '../common/index.js';

export default function DashboardShell({ title, subtitle, accentTone = 'lime', modules = [], quickLinks = [] }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#303030] pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone={ROLE_BADGE_TONES[user?.role] ?? accentTone} dot>
                {getRoleLabel(user?.role)} Workspace
              </Badge>
              {user?.isVerified && <Badge tone="lime">Verified</Badge>}
            </div>

            <h1 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-[#A3A3A3] sm:text-base">
              Signed in as <span className="text-white">{user?.name}</span> · {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/profile"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#303030] bg-[#171717] px-4 text-sm font-medium text-white transition hover:border-[#B6FF00]/55 hover:text-[#B6FF00]"
            >
              <UserCircle2 className="h-4 w-4" aria-hidden="true" />
              Profile
            </Link>
            <Button variant="secondary" size="md" leftIcon={LogOut} onClick={handleLogout}>
              Sign out
            </Button>
          </div>
        </div>

        {/* Workspace modules */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="flex flex-col justify-between rounded-2xl border border-[#303030] bg-[#171717] p-6 transition-all duration-200 hover:border-[#B6FF00]/45"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#303030] bg-[#202020] text-[#B6FF00]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {mod.status && <Badge tone={mod.tone ?? 'neutral'}>{mod.status}</Badge>}
                  </div>
                  <h2 className="font-display mt-5 text-lg font-semibold text-white">
                    {mod.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                    {mod.description}
                  </p>
                </div>

                {mod.to && (
                  <Link
                    to={mod.to}
                    className="mt-5 inline-flex items-center text-xs font-semibold text-[#B6FF00] transition hover:text-[#C6FF33]"
                  >
                    {mod.linkLabel ?? 'Open'} &rarr;
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick links */}
        {quickLinks.length > 0 && (
          <div className="mt-10 rounded-2xl border border-[#303030] bg-[#101010] p-6">
            <h2 className="font-mono text-xs font-semibold tracking-[0.1em] text-[#A3A3A3] uppercase">
              Quick Actions
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="inline-flex h-10 items-center rounded-xl border border-[#303030] bg-[#202020] px-4 text-xs font-medium text-white transition hover:border-[#00E5FF]/55 hover:text-[#00E5FF]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

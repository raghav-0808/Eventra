import { Loader2, ShieldAlert } from 'lucide-react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { getDashboardPath, getRoleLabel } from '../../utils/roles.js';

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, isAuthenticated, isInitializing } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-[#080808] text-[#A3A3A3]">
        <Loader2 className="h-7 w-7 animate-spin text-[#B6FF00]" aria-hidden="true" />
        <p className="font-mono text-xs tracking-[0.08em] uppercase">Verifying session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (Array.isArray(allowedRoles) && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    const homeDashboard = getDashboardPath(user.role);

    return (
      <section className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
        <div className="w-full rounded-3xl border border-[#303030] bg-[#171717] p-8">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF3864]/35 bg-[#FF3864]/12 text-[#FF3864]">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-4 font-mono text-xs font-semibold tracking-[0.14em] text-[#FF3864] uppercase">
            Access Restricted · 403
          </p>
          <h1 className="font-display mt-2 text-2xl font-bold text-white">
            Insufficient permissions
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
            Your account role is <strong className="text-white">{getRoleLabel(user.role)}</strong>,
            which does not have access to this workspace.
          </p>
          <Link
            to={homeDashboard}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-xl border border-[#B6FF00] bg-[#B6FF00] px-5 text-sm font-semibold text-[#080808] transition hover:bg-[#C6FF33] hover:shadow-[var(--shadow-glow-lime)]"
          >
            Go to {getRoleLabel(user.role)} Dashboard
          </Link>
        </div>
      </section>
    );
  }

  return children;
}

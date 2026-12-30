import { Loader2 } from 'lucide-react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { getDashboardPath } from '../../utils/roles.js';

export default function PublicOnlyRoute({ children }) {
  const { user, isAuthenticated, isInitializing } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-[#080808] text-[#A3A3A3]">
        <Loader2 className="h-7 w-7 animate-spin text-[#B6FF00]" aria-hidden="true" />
        <p className="font-mono text-xs tracking-[0.08em] uppercase">Loading...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname || getDashboardPath(user.role);
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}

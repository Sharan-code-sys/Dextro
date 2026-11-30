import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import DexMascot from '../mascot/DexMascot';

function ProtectedRoute({ children }) {
  const { isAuthenticated, isAuthReady } = useAuth();
  const location = useLocation();

  if (isAuthReady === false) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f5f7ff] px-4 text-center"
      >
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        <DexMascot mood="thinking" size={88} showBadge={false} />
        <p className="font-heading text-sm font-extrabold text-indigo-950">
          Checking your explorer pass...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children ?? <Outlet />;
}

export default ProtectedRoute;

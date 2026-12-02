import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { LoadingScreen } from '~/components/feedback/LoadingScreen';
import { useAuth } from '~/hooks/auth/useAuth';
import { ROUTES } from '~/routes';

/** Renders its child routes only for a signed-in user. */
export const ProtectedRoute = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return <LoadingScreen />;
  }

  if (status === 'unauthenticated') {
    return <Navigate to={ROUTES.signIn} replace state={{ from: location }} />;
  }

  return <Outlet />;
};

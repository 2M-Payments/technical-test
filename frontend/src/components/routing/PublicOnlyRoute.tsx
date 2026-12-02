import { Navigate, Outlet } from 'react-router-dom';

import { LoadingScreen } from '~/components/feedback/LoadingScreen';
import { useAuth } from '~/hooks/auth/useAuth';
import { ROUTES } from '~/routes';

/** Keeps signed-in users away from the sign-in and sign-up pages. */
export const PublicOnlyRoute = () => {
  const { status } = useAuth();

  if (status === 'loading') {
    return <LoadingScreen />;
  }

  if (status === 'authenticated') {
    return <Navigate to={ROUTES.products} replace />;
  }

  return <Outlet />;
};

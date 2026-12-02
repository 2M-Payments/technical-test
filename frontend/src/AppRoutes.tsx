import { Navigate, Route, Routes } from 'react-router-dom';

import { AppLayout } from '~/components/layout/AppLayout';
import { ProtectedRoute } from '~/components/routing/ProtectedRoute';
import { PublicOnlyRoute } from '~/components/routing/PublicOnlyRoute';
import { NotFoundPage } from '~/pages/NotFoundPage';
import { SignInPage } from '~/pages/SignInPage';
import { SignUpPage } from '~/pages/SignUpPage';
import { ROUTES } from '~/routes';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route path={ROUTES.signIn} element={<SignInPage />} />
        <Route path={ROUTES.signUp} element={<SignUpPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to={ROUTES.products} replace />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

import { Link } from 'react-router-dom';

import { AuthLayout } from '~/components/auth/AuthLayout';
import { SignInForm } from '~/components/auth/SignInForm';
import { ROUTES } from '~/routes';

export const SignInPage = () => (
  <AuthLayout
    title="Entrar"
    footer={
      <>
        Ainda não tem conta? &nbsp;
        <b>
          <Link to={ROUTES.signUp}>Criar conta</Link>
        </b>
      </>
    }
  >
    <SignInForm />
  </AuthLayout>
);

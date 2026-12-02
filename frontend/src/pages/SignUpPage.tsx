import { Link } from "react-router-dom";

import { AuthLayout } from "~/components/auth/AuthLayout";
import { SignUpForm } from "~/components/auth/SignUpForm";
import { ROUTES } from "~/routes";

export const SignUpPage = () => (
  <AuthLayout
    title="Criar conta"
    footer={
      <>
        Já tem uma conta?
        &nbsp;
        <b>
          <Link to={ROUTES.signIn}>Entrar</Link>
        </b>
      </>
    }
  >
    <SignUpForm />
  </AuthLayout>
);

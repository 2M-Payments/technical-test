import { useState } from 'react';
import { useLocation, useNavigate, type Location } from 'react-router-dom';

import { useAuth } from '~/hooks/auth/useAuth';
import { ROUTES } from '~/routes';
import type { SignInInput } from '~/types/auth';
import { getErrorMessage } from '~/utils/errors';

type RedirectState = { from?: Location } | null;

/** Signs the user in and returns them to the page they were trying to open. */
export const useSignInForm = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo =
    (location.state as RedirectState)?.from?.pathname ?? ROUTES.products;

  const handleFinish = async ({ email, password }: SignInInput) => {
    setError(null);
    setIsSubmitting(true);

    try {
      await signIn({ email: email.trim(), password });
      navigate(redirectTo, { replace: true });
    } catch (signInError) {
      setError(getErrorMessage(signInError, 'E-mail ou senha inválidos.'));
      setIsSubmitting(false);
    }
  };

  return { error, isSubmitting, handleFinish };
};

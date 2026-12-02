import { useState } from 'react';

import { useAuth } from '~/hooks/auth/useAuth';
import { useNotify } from '~/hooks/common/useNotify';

export const useSignOut = () => {
  const { signOut } = useAuth();
  const notify = useNotify();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);

    try {
      await signOut();
    } catch (error) {
      notify.error(error);
      setIsSigningOut(false);
    }
  };

  return { isSigningOut, handleSignOut };
};

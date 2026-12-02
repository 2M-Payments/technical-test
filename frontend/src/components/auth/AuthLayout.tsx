import { Typography } from 'antd';
import type { ReactNode } from 'react';

import { AppLogo } from '~/components/layout/AppLogo';

type AuthLayoutProps = {
  /** Page heading, for screen readers only: the submit button already says it. */
  title: string;
  /** Link to the other auth page, shown under the form. */
  footer: ReactNode;
  children: ReactNode;
};

/** Centered logo, form and footer link for the sign-in and sign-up pages. */
export const AuthLayout = ({ title, footer, children }: AuthLayoutProps) => (
  <main className="flex min-h-dvh items-center justify-center bg-white p-4">
    <div className="w-full max-w-sm">
      <AppLogo size={96} className="mx-auto mb-8 block" />
      <h1 className="sr-only">{title}</h1>
      {children}
      <Typography.Paragraph type="secondary" className="!mt-6 !mb-0 text-center">
        {footer}
      </Typography.Paragraph>
    </div>
  </main>
);

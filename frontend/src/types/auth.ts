export type User = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Session = {
  id: string;
  userId: string;
  expiresAt: string;
};

export type SessionResponse = {
  session: Session;
  user: User;
};

export type SignInInput = {
  email: string;
  password: string;
};

export type SignUpInput = SignInInput & {
  name: string;
};

/** Profile fields the user may change; email, password and localities are not here. */
export type UpdateProfileInput = {
  name: string;
};

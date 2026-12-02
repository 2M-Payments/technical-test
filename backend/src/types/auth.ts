/**
 * Authenticated user returned by Better Auth.
 *
 * @public
 */
export type AuthUserDto = {
  /** Stable user identifier. */
  id: string;
  /** User display name. */
  name: string;
  /** Verified or unverified user email address. */
  email: string;
  /** Whether the user has verified their email address. */
  emailVerified: boolean;
  /** Optional user profile image URL. */
  image: string | null;
  /** ISO 8601 user creation timestamp. */
  createdAt: string;
  /** ISO 8601 user update timestamp. */
  updatedAt: string;
};

/**
 * Active Better Auth session.
 *
 * @remarks
 * The token is returned by Better Auth and must not be written to application
 * logs.
 *
 * @public
 */
export type AuthSessionDto = {
  /** Stable session identifier. */
  id: string;
  /** Identifier of the authenticated user. */
  userId: string;
  /** Opaque session token. */
  token: string;
  /** ISO 8601 session expiration timestamp. */
  expiresAt: string;
  /** Optional IP address associated with the session. */
  ipAddress: string | null;
  /** Optional user-agent associated with the session. */
  userAgent: string | null;
  /** ISO 8601 session creation timestamp. */
  createdAt: string;
  /** ISO 8601 session update timestamp. */
  updatedAt: string;
};

/**
 * Response for the current-user endpoint.
 *
 * @remarks
 * The value is `null` when the request does not have an active session.
 *
 * @public
 */
export type CurrentUserResponseDto = {
  /** Active user session. */
  session: AuthSessionDto;
  /** Authenticated user. */
  user: AuthUserDto;
} | null;

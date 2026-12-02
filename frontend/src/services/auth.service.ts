import { api } from '~/services/api';
import type {
  SessionResponse,
  SignInInput,
  SignUpInput,
  User,
} from '~/types/auth';

export const authService = {
  async getSession(): Promise<SessionResponse | null> {
    const { data } = await api.get<SessionResponse | null>('/auth/get-session');

    return data;
  },

  async signIn(input: SignInInput): Promise<User> {
    const { data } = await api.post<{ user: User }>('/auth/sign-in/email', input);

    return data.user;
  },

  async signUp(input: SignUpInput): Promise<User> {
    const { data } = await api.post<{ user: User }>('/auth/sign-up/email', input);

    return data.user;
  },

  async signOut(): Promise<void> {
    await api.post('/auth/sign-out');
  },
};

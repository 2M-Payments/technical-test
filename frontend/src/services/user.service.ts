import { api } from '~/services/api';
import type { UpdateProfileInput, User } from '~/types/auth';

export const userService = {
  async updateMe(input: UpdateProfileInput): Promise<User> {
    const { data } = await api.patch<User>('/users/me', input);

    return data;
  },
};

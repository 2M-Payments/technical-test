import { describe, expect, it } from '@rstest/core';

import { updateCurrentUserDto } from '~/dtos/user.dto';

describe('updateCurrentUserDto', () => {
  it('trims the name', () => {
    expect(updateCurrentUserDto.parse({ name: '  Ada  ' })).toEqual({
      name: 'Ada',
    });
  });

  it('rejects a missing or invalid name', () => {
    for (const input of [{}, { name: '   ' }, { name: 'a'.repeat(151) }]) {
      expect(updateCurrentUserDto.safeParse(input).success).toBe(false);
    }
  });

  it('rejects fields that cannot be changed here', () => {
    for (const input of [
      { email: 'other@example.com', name: 'Ada' },
      { image: 'https://example.com/a.png', name: 'Ada' },
      { localityIds: [1], name: 'Ada' },
      { name: 'Ada', password: 'password1234' },
    ]) {
      expect(updateCurrentUserDto.safeParse(input).success).toBe(false);
    }
  });
});

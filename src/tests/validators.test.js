import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validatePlaylistName
} from '@/utils/validators';

describe('form validation', () => {
  test('rejects an invalid email address', () => {
    expect(validateEmail('not-an-email')).toBe('Enter a valid email address');
  });

  test('rejects mismatched password confirmation', () => {
    expect(validateConfirmPassword('pass12345', 'pass1234')).toBe('Passwords do not match');
  });

  test('rejects a duplicate playlist name ignoring case', () => {
    expect(validatePlaylistName('gym', ['Gym'])).toBe('A playlist with this name already exists');
  });
});

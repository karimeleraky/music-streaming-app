import { MIN_PASSWORD_LENGTH } from '@/utils/constants';

const MAX_NAME_LENGTH = 30;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePlaylistName(name, existingNames) {
  const trimmed = name.trim();

  if (trimmed === '') {
    return 'Playlist name is required';
  }
  if (trimmed.length > MAX_NAME_LENGTH) {
    return `Playlist name must be ${MAX_NAME_LENGTH} characters or less`;
  }
  const exists = existingNames.some(
    (existing) => existing.toLowerCase() === trimmed.toLowerCase()
  );
  if (exists) {
    return 'A playlist with this name already exists';
  }
  return '';
}

export function validateRequired(value, label) {
  return value.trim() === '' ? `${label} is required` : '';
}

export function validateEmail(email) {
  const trimmed = email.trim();
  if (trimmed === '') return 'Email is required';
  if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address';
  return '';
}

export function validatePassword(password) {
  if (password === '') return 'Password is required';
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  return '';
}

export function validateConfirmPassword(password, confirmation) {
  if (confirmation === '') return 'Confirm your password';
  if (password !== confirmation) return 'Passwords do not match';
  return '';
}

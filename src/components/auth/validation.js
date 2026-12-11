// ---------------------------------------------------------------------------
// components/auth/validation.js
// ---------------------------------------------------------------------------
// Validation rules shared by the login and signup forms.
// ---------------------------------------------------------------------------

// Simple e-mail check: something@something.something (no spaces).
// The old regex only allowed 2-3 letter endings, so valid addresses such as
// "me@company.info" or "me@site.photography" were rejected.
export const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

// Appwrite requires passwords of at least 8 characters.
export const MIN_PASSWORD_LENGTH = 8;

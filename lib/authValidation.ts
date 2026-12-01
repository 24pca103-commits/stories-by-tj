// Shared login validation — used by the login form (client) and /api/auth/login (server)
// so both sides enforce exactly the same rules.

export type LoginMethod = 'email' | 'code';

export interface LoginFields {
  email: string;
  password: string;
  code: string;
}

export type LoginErrors = Partial<Record<keyof LoginFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Couple access codes look like TJ-2026-AK (studio prefix, year, couple initials)
const CODE_RE = /^TJ-\d{4}-[A-Z]{2,4}$/;

export const PASSWORD_MIN = 8;

export const normalizeEmail = (v: string) => v.trim().toLowerCase();
export const normalizeCode = (v: string) => v.trim().toUpperCase().replace(/\s+/g, '');

export function validateEmail(value: string): string | undefined {
  const v = value.trim();
  if (!v) return 'Email address is required.';
  if (v.length > 254) return 'Email address is too long.';
  if (!EMAIL_RE.test(v)) return 'Enter a valid email address, e.g. name@example.com.';
  return undefined;
}

export function validatePassword(value: string): string | undefined {
  if (!value) return 'Password is required.';
  if (value.length < PASSWORD_MIN) return `Password must be at least ${PASSWORD_MIN} characters.`;
  if (value.length > 128) return 'Password is too long.';
  return undefined;
}

export function validateCode(value: string): string | undefined {
  const v = normalizeCode(value);
  if (!v) return 'Access code is required.';
  if (!CODE_RE.test(v)) return 'Use the format TJ-YYYY-XX, e.g. TJ-2026-AK.';
  return undefined;
}

export function validateLogin(method: LoginMethod, fields: LoginFields): LoginErrors {
  const errors: LoginErrors = {};
  if (method === 'email') {
    const e = validateEmail(fields.email);
    const p = validatePassword(fields.password);
    if (e) errors.email = e;
    if (p) errors.password = p;
  } else {
    const c = validateCode(fields.code);
    if (c) errors.code = c;
  }
  return errors;
}

import { NextResponse } from 'next/server';
import {
  validateLogin,
  normalizeEmail,
  normalizeCode,
  type LoginMethod,
} from '@/lib/authValidation';

// Demo client accounts. Replace with a database lookup + hashed passwords
// (e.g. bcrypt/argon2) when the real backend is connected.
const CLIENT_ACCOUNTS = [
  {
    email: 'ananya.karthik@example.com',
    password: 'Heirloom@2026',
    code: 'TJ-2026-AK',
    coupleName: 'Ananya & Karthik',
  },
];

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const method: LoginMethod = body.method === 'code' ? 'code' : 'email';
  const fields = {
    email: typeof body.email === 'string' ? body.email : '',
    password: typeof body.password === 'string' ? body.password : '',
    code: typeof body.code === 'string' ? body.code : '',
  };

  // Step 1 — same field rules as the form
  const fieldErrors = validateLogin(method, fields);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json({ error: 'Please correct the highlighted fields.', fieldErrors }, { status: 400 });
  }

  // Step 2 — credential check
  const account =
    method === 'email'
      ? CLIENT_ACCOUNTS.find((a) => a.email === normalizeEmail(fields.email) && a.password === fields.password)
      : CLIENT_ACCOUNTS.find((a) => a.code === normalizeCode(fields.code));

  // Small delay to slow down guessing
  await new Promise((r) => setTimeout(r, 600));

  if (!account) {
    return NextResponse.json(
      {
        error:
          method === 'email'
            ? 'Incorrect email or password. Please try again.'
            : 'That access code was not recognised. Check your delivery message from TJ.',
      },
      { status: 401 }
    );
  }

  return NextResponse.json({ success: true, coupleName: account.coupleName }, { status: 200 });
}

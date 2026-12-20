import { NextResponse } from 'next/server';
import { checkPasscode, createToken } from '@/lib/adminAuth';

// Simple in-memory rate limiter against passcode brute-force attempts (per IP)
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;
const attempts = new Map();

function getClientKey(req) {
  return (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
}

function isRateLimited(key) {
  const entry = attempts.get(key);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    attempts.delete(key);
    return false;
  }
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(key) {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || now > entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export async function POST(req) {
  try {
    const clientKey = getClientKey(req);
    if (isRateLimited(clientKey)) {
      return NextResponse.json(
        { success: false, message: 'Too many failed attempts. Please try again in a few minutes.' },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Strict Type Checking
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Invalid payload structure.' },
        { status: 400 }
      );
    }

    const { passcode } = body;

    // Enforce string type check
    if (typeof passcode !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Passcode must be a valid string.' },
        { status: 400 }
      );
    }

    const trimmedPasscode = passcode.trim();
    if (!trimmedPasscode) {
      return NextResponse.json(
        { success: false, message: 'Passcode cannot be empty.' },
        { status: 400 }
      );
    }

    // Read passcode dynamically from environment variable process.env.ADMIN_PASSCODE
    const expectedPasscode = (process.env.ADMIN_PASSCODE || '').trim();

    if (!expectedPasscode) {
      console.error('Server Configuration Warning: ADMIN_PASSCODE environment variable is not set.');
      return NextResponse.json(
        { success: false, message: 'Server configuration error: ADMIN_PASSCODE environment variable is missing.' },
        { status: 500 }
      );
    }

    if (checkPasscode(trimmedPasscode)) {
      attempts.delete(clientKey);
      return NextResponse.json({
        success: true,
        message: 'Authentication successful.',
        token: createToken(),
      });
    } else {
      recordFailure(clientKey);
      return NextResponse.json(
        { success: false, message: 'Incorrect admin passcode.' },
        { status: 401 }
      );
    }
  } catch (err) {
    console.error('Admin authentication API error:', err);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error.' },
      { status: 500 }
    );
  }
}

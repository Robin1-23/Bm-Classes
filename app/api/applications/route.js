import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { isAuthorized } from '@/lib/adminAuth';
import { notifyLead } from '@/lib/notifyLead';

const unauthorized = () =>
  NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });

// Cloud Persistence Store (REST API Endpoint for cross-device persistence across mobile & desktop)
// NOTE: Consider migrating to an authenticated database (e.g. Supabase / Vercel Postgres) for student PII.
const CLOUD_STORE_URL = 'https://api.restful-api.dev/objects/ff8081819f7e10ae019fefb84e3622d8';

// Local disk path (supporting serverless /tmp fallback if read-only)
const dataDirPath = path.join(process.cwd(), 'data');
const localFilePath = path.join(dataDirPath, 'registrations.json');
const tmpFilePath = path.join('/tmp', 'registrations.json');

const clamp = (value, max) => String(value ?? '').trim().slice(0, max);

function getWritablePath() {
  try {
    if (!fs.existsSync(dataDirPath)) {
      fs.mkdirSync(dataDirPath, { recursive: true });
    }
    return localFilePath;
  } catch (err) {
    return tmpFilePath;
  }
}

// Helper to read registrations from local disk
function readLocalRegistrations() {
  const targetPath = getWritablePath();
  try {
    if (fs.existsSync(targetPath)) {
      const content = fs.readFileSync(targetPath, 'utf-8');
      return JSON.parse(content || '[]');
    }
    if (fs.existsSync(localFilePath)) {
      const content = fs.readFileSync(localFilePath, 'utf-8');
      return JSON.parse(content || '[]');
    }
  } catch (err) {
    console.error('Error reading local registrations:', err);
  }
  return [];
}

// Helper to save registrations to local disk
function writeLocalRegistrations(data) {
  const targetPath = getWritablePath();
  try {
    const dir = path.dirname(targetPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(targetPath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing local registrations:', err);
  }
}

// Helper to fetch registrations from Cloud Store. Returns null if unreachable so callers
// can distinguish an empty cloud store from a network failure.
async function fetchCloudRegistrations() {
  try {
    const res = await fetch(CLOUD_STORE_URL, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const json = await res.json();
      if (json && Array.isArray(json.data)) {
        return json.data;
      }
    }
  } catch (err) {
    console.error('Error fetching cloud registrations:', err);
  }
  return null;
}

// Helper to save registrations to Cloud Store
async function pushCloudRegistrations(data) {
  try {
    await fetch(CLOUD_STORE_URL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        name: 'bmclasses_apps',
        data: data,
      }),
    });
  } catch (err) {
    console.error('Error pushing cloud registrations:', err);
  }
}

// Unified helper to read registrations: treat Cloud Store as authoritative when reachable
// (so deleted leads are not resurrected from stale serverless /tmp files), and fall back to local only when offline.
async function getMergedRegistrations() {
  const cloudList = await fetchCloudRegistrations();
  if (cloudList !== null) {
    cloudList.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    writeLocalRegistrations(cloudList);
    return cloudList;
  }

  const localList = readLocalRegistrations();
  localList.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  return localList;
}

// GET: Fetch all application submissions (for Admin Panel & Mobile/Desktop Sync)
export async function GET(req) {
  if (!isAuthorized(req)) return unauthorized();
  const registrations = await getMergedRegistrations();
  return NextResponse.json(
    {
      success: true,
      count: registrations.length,
      applications: registrations,
      syncedAt: new Date().toISOString(),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

// POST: Save a new student application (from website forms or admin desk)
export async function POST(req) {
  try {
    const body = await req.json();
    const { studentName, phoneNumber, email, selectedProgram, marksPercentage, lockPassId } = body;
    // Only the admin desk may set CRM fields; public forms must not overwrite them.
    const isAdmin = isAuthorized(req);
    const { source, status, notes } = isAdmin ? body : { source: body.source };

    // Strict Validations
    if (typeof studentName !== 'string' || !studentName.trim()) {
      return NextResponse.json({ success: false, message: 'Student name is required.' }, { status: 400 });
    }

    const cleanPhone = String(phoneNumber || '').replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      return NextResponse.json({ success: false, message: 'Please provide a valid 10-digit Indian mobile number.' }, { status: 400 });
    }

    const cleanEmail = clamp(email, 180);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (cleanEmail && !emailRegex.test(cleanEmail)) {
      return NextResponse.json({ success: false, message: 'Please provide a valid email address.' }, { status: 400 });
    }

    const now = Date.now();
    const newApplication = {
      id: `APP-${now}`,
      studentName: clamp(studentName, 120),
      phoneNumber: cleanPhone,
      email: cleanEmail,
      selectedProgram: clamp(selectedProgram, 160) || 'General Inquiry',
      marksPercentage: marksPercentage ? clamp(marksPercentage, 40) : null,
      lockPassId: lockPassId ? clamp(lockPassId, 60) : null,
      source: clamp(source, 100) || 'Website Registration Modal',
      status: clamp(status, 40) || 'New Lead',
      notes: clamp(notes, 2000),
      submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      timestamp: now,
    };

    const registrations = await getMergedRegistrations();

    // Enforce a 1-minute idempotent retry window so double-taps deduplicate
    // without allowing unauthenticated overwrites of older leads
    const DUPLICATE_WINDOW_MS = 60 * 1000;
    const duplicate = registrations.find(
      (r) =>
        r.phoneNumber === cleanPhone &&
        r.studentName === newApplication.studentName &&
        now - (r.timestamp || 0) < DUPLICATE_WINDOW_MS
    );

    // Alert the team first: it also keeps a copy of the lead outside the store
    if (!isAdmin) await notifyLead(newApplication, { repeat: Boolean(duplicate) });

    if (duplicate) {
      // Update existing record rather than creating duplicate; keep admin-managed fields
      Object.assign(duplicate, newApplication, {
        id: duplicate.id,
        status: status || duplicate.status || newApplication.status,
        notes: notes || duplicate.notes || '',
      });
    } else {
      registrations.unshift(newApplication);
    }

    // Save locally and push to Cloud Store
    writeLocalRegistrations(registrations);
    await pushCloudRegistrations(registrations);

    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully!',
      application: duplicate || newApplication,
    });
  } catch (err) {
    console.error('API Error saving application:', err);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}

// PATCH: Update an application (e.g. status or notes)
export async function PATCH(req) {
  if (!isAuthorized(req)) return unauthorized();
  try {
    const body = await req.json();
    const { id, status, notes, studentName, phoneNumber, email, selectedProgram, marksPercentage } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: 'Application ID is required.' }, { status: 400 });
    }

    const registrations = await getMergedRegistrations();
    const index = registrations.findIndex((app) => app.id === id);

    if (index === -1) {
      return NextResponse.json({ success: false, message: 'Application not found.' }, { status: 404 });
    }

    registrations[index] = {
      ...registrations[index],
      ...(status !== undefined && { status: clamp(status, 40) }),
      ...(notes !== undefined && { notes: clamp(notes, 2000) }),
      ...(studentName && { studentName: clamp(studentName, 120) }),
      ...(phoneNumber && { phoneNumber: String(phoneNumber).replace(/\D/g, '').slice(0, 10) }),
      ...(email !== undefined && { email: clamp(email, 180) }),
      ...(selectedProgram && { selectedProgram: clamp(selectedProgram, 160) }),
      ...(marksPercentage !== undefined && { marksPercentage: marksPercentage ? clamp(marksPercentage, 40) : null }),
      updatedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    writeLocalRegistrations(registrations);
    await pushCloudRegistrations(registrations);

    return NextResponse.json({
      success: true,
      message: 'Application updated successfully!',
      application: registrations[index],
    });
  } catch (err) {
    console.error('API Error updating application:', err);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}

// DELETE: Delete an application by ID
export async function DELETE(req) {
  if (!isAuthorized(req)) return unauthorized();
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, message: 'Application ID is required' }, { status: 400 });
    }

    let registrations = await getMergedRegistrations();
    registrations = registrations.filter((app) => app.id !== id);

    writeLocalRegistrations(registrations);
    await pushCloudRegistrations(registrations);

    return NextResponse.json({ success: true, message: 'Application deleted successfully' });
  } catch (err) {
    console.error('API Error deleting application:', err);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}

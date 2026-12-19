import connectDB from '@/lib/db';
import CourseRegistration from '@/models/CourseRegistration';
import { auth } from '@/auth';

const ALLOWED_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// 07XXXXXXXX, +947XXXXXXXX, 947XXXXXXXX -> 947XXXXXXXX
function normalizeLkNumber(input) {
  let n = String(input).replace(/[\s\-()+]/g, '');
  if (n.startsWith('0')) n = '94' + n.slice(1);
  return /^947\d{8}$/.test(n) ? n : null;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }

  const { name, grade, whatsappNumber, preferredDay, website } = body ?? {};

  // Honeypot bot protection
  if (typeof website === 'string' && website.trim() !== '') {
    return Response.json({ success: true }, { status: 200 });
  }

  if (typeof name !== 'string' || typeof grade !== 'string' || typeof whatsappNumber !== 'string') {
    return Response.json({ success: false, error: 'All fields are required' }, { status: 400 });
  }

  const cleanName = name.trim();
  const cleanGrade = grade.trim();

  if (!cleanName || cleanName.length > 80) {
    return Response.json({ success: false, error: 'Please enter a valid student name' }, { status: 400 });
  }

  if (!cleanGrade || cleanGrade.length > 30) {
    return Response.json({ success: false, error: 'Please enter a valid grade' }, { status: 400 });
  }

  const normalizedNumber = normalizeLkNumber(whatsappNumber);
  if (!normalizedNumber) {
    return Response.json(
      { success: false, error: 'Please enter a valid Sri Lankan mobile number (e.g. 07XXXXXXXX)' },
      { status: 400 }
    );
  }

  if (!ALLOWED_DAYS.includes(preferredDay)) {
    return Response.json({ success: false, error: 'Please select a valid day of the week' }, { status: 400 });
  }

  try {
    await connectDB();
    await CourseRegistration.create({
      name: cleanName,
      grade: cleanGrade,
      whatsappNumber: normalizedNumber,
      preferredDay,
    });

    return Response.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('POST /api/register failed:', error);
    return Response.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await auth();
    if (session?.user?.role !== 'admin') {
      return Response.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    await connectDB();
    const registrations = await CourseRegistration.find().sort({ createdAt: -1 }).lean();
    return Response.json({ success: true, registrations });
  } catch (error) {
    console.error('GET /api/register failed:', error);
    return Response.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { sendInterestEmails } from '../../../lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, item, note } = body;

    if (!name || !email) {
      return NextResponse.json({ error: 'Missing name or email' }, { status: 400 });
    }

    await sendInterestEmails({ name, email, item: item || 'General Interest', note });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Unable to send interest', details: (error as Error).message }, { status: 500 });
  }
}

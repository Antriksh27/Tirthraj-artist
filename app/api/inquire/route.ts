import { NextResponse } from 'next/server';
import { siteSettings } from '@/lib/data/site';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, artworkRef, message } = body;

    // Validate
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Since we don't have a live transactional email key (e.g. Resend) for this demo, 
    // we fallback to logging the submission robustly to the console.
    console.log('\n=======================================');
    console.log('   NEW INQUIRY SUBMISSION (FALLBACK)   ');
    console.log('=======================================');
    console.log(`To: ${siteSettings.contactEmail}`);
    console.log(`From: ${name} (${email})`);
    console.log(`Artwork Reference: ${artworkRef || 'General Inquiry'}`);
    console.log(`Message: \n${message}`);
    console.log('=======================================\n');

    // Simulate network delay for realistic UI state
    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error processing inquiry:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

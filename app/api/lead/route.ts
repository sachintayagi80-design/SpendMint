import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function POST(request: Request) {
  try {
    const { email, companyName, role, teamSize, auditId } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid tracking communication format specified.' }, { status: 400 });
    }

    // Basic Honeypot / Rate Limiting placeholder confirmation checks
    const { error: dbError } = await supabase
      .from('spendmint_leads')
      .insert([{ email, company_name: companyName, role, team_size: Number(teamSize), audit_id: auditId }]);

    if (dbError) throw dbError;

    // Optional transactional email firing logic block interface
    if (process.env.RESEND_API_KEY) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'SpendMint Operations <audits@spendmint.rocks>',
          to: [email],
          subject: 'Your SpendMint AI Efficiency Audit Summary Architecture Blueprint',
          html: `<p>Your internal pipeline evaluation parameters have successfully compiled. Reference ID: ${auditId}. A secondary structural specialist will reach out to analyze infrastructure deployment optimization protocols shortly.</p>`
        })
      });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Lead sync tracking runtime error:', err);
    return NextResponse.json({ error: 'Internal capture systems synchronization fault.' }, { status: 500 });
  }
}
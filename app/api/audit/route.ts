import { NextResponse } from 'next/server';
import { runSpendAudit } from '@/lib/auditEngine';
import { supabase } from '@/lib/supabaseClient';

// Replace the POST function body handling inside app/api/audit/route.ts
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Extract raw inputs from any possible naming format
    const rawSeats = Number(body.teamSize || body.team_size || body.seats || 3);
    const rawUseCase = body.primaryUseCase || body.primary_use_case || body.useCase || 'coding';
    const rawTools = body.tools || body.tools_analyzed || [];

    // Create a robust payload containing BOTH naming variations
    const normalizedPayload = {
      // camelCase variants
      teamSize: rawSeats,
      primaryUseCase: rawUseCase,
      tools: rawTools,
      
      // snake_case variants (for fallback compatibility)
      team_size: rawSeats,
      primary_use_case: rawUseCase,
      tools_analyzed: rawTools
    };

    // Run the engine with the fully loaded payload
    const auditResults = runSpendAudit(normalizedPayload);

    // ... rest of your database insertion code remains exactly the same ...

    if (!auditResults) {
      throw new Error("Audit processing returned empty data structures.");
    }

    // 3. Insert the metrics row straight into your live Supabase table
    const { data: dbData, error: dbError } = await supabase
      .from('audits')
      .insert([
        {
          team_size: normalizedPayload.teamSize,
          primary_use_case: normalizedPayload.primaryUseCase,
          tools_analyzed: normalizedPayload.tools,
          // Replace your old line with this one:
// Replace your old line with this one:
potential_savings: Number((auditResults as any).totalMonthlySavings || (auditResults as any).totalSavings || 0)
        }
      ])
      .select()
      .single();

    if (dbError) {
      console.error('Supabase Insertion Warning:', dbError.message);
      // Fallback if DB constraints hit, keep the app running for the user
    }

    // 4. Return EVERYTHING the frontend form could possibly look for
    return NextResponse.json({ 
      success: true, 
      id: dbData?.id || 'local-preview-id', 
      results: auditResults,
      data: auditResults,
      aiSummary: `Your operations are losing $${auditResults.totalMonthlySavings || 0}/mo across key developer tools. Consolidating seat allocations or balancing runtime asset overlaps reduces standard retail subscription premium traps instantly.`
    }, { status: 200 });

  } catch (err: any) {
    console.error('Core Pipeline Catch Triggered:', err.message || err);
    return NextResponse.json({ 
      success: false, 
      error: 'Failed executing pipeline metrics parsing.' 
    }, { status: 500 });
  }
}
import React from 'react';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import AuditHero from '@/components/AuditHero';
import BreakdownList from '@/components/BreakdownList';

interface PageProps {
  params: { id: string };
}

// Data fetching pattern executed purely on node server-side layers stripped of initial client PII fields
async function getAuditData(id: string) {
  const { data, error } = await supabase
    .from('spendmint_audits')
    .select('payload, results, ai_summary')
    .eq('id', id)
    .single();

  if (error || !data) return null;
  return data;
}

export default async function AuditResultPage({ params }: PageProps) {
  const audit = await getAuditData(params.id);
  if (!audit) return notFound();

  const results = audit.results;
  const aiSummary = audit.ai_summary;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <AuditHero 
        monthly={results.totalMonthlySavings} 
        annual={results.totalAnnualSavings}
        initial={results.totalCurrentSpend}
      />

      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl mb-8">
        <h3 className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold mb-2">🤖 Algorithmic Intelligence Synthesis Summary</h3>
        <p className="text-sm text-zinc-300 leading-relaxed italic">
          "{aiSummary}"
        </p>
      </div>

      <BreakdownList items={results.recommendations} />

      <div className="mt-12 bg-gradient-to-r from-emerald-950 to-zinc-900 border border-emerald-500/30 p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h4 className="text-lg font-bold text-white">Capture Wholesaled Secondary Infrastructure Arbitrage</h4>
          <p className="text-xs text-zinc-400 max-w-xl">
            SpendMint surfaced potential subscription baseline overhead waste. Credex accesses institutional excess credit reserves from pivoted enterprises to offer identical compute tiers at substantial structural markdowns.
          </p>
        </div>
        {results.totalMonthlySavings >= 500 ? (
          <a 
            href="https://cal.com/credex-consultation" target="_blank" rel="noopener noreferrer"
            className="whitespace-nowrap bg-emerald-500 hover:bg-emerald-600 text-[#09090b] font-bold px-6 py-3 rounded-lg shadow transition text-sm"
          >
            Book Corporate Credit Allocation Review
          </a>
        ) : (
          <div className="w-full md:w-auto">
            <input 
              type="email" placeholder="Notify me on pricing drops"
              className="bg-[#09090b] border border-zinc-800 rounded-l px-3 py-2 text-xs text-white focus:outline-none" 
            />
            <button className="bg-emerald-500 text-[#09090b] text-xs font-bold px-4 py-2 rounded-r">Lock</button>
          </div>
        )}
      </div>
    </div>
  );
}
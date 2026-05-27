"use client";

import React, { useState, useEffect } from 'react';

interface LocalTool {
  toolId: string;
  planId: string;
  monthlySpend: number;
  seats: number;
}

interface ToolRecommendation {
  toolId: string;
  currentSpend: number;
  recommendedPlan: string;
  recommendedSpend: number;
  savings: number;
  reason: string;
}

interface AuditResults {
  totalCurrentSpend: number;
  totalRecommendedSpend: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  recommendations: ToolRecommendation[];
  requiresConsultation: boolean;
}

const SUPPORTED_TOOLS = [
  { id: 'cursor', name: 'Cursor', plans: ['hobby', 'pro', 'business', 'enterprise'] },
  { id: 'copilot', name: 'GitHub Copilot', plans: ['individual', 'business', 'enterprise'] },
  { id: 'claude', name: 'Claude AI', plans: ['free', 'pro', 'team', 'enterprise'] },
  { id: 'chatgpt', name: 'ChatGPT OpenAI', plans: ['plus', 'team', 'enterprise'] },
  { id: 'windsurf', name: 'Windsurf IDE', plans: ['individual', 'team', 'enterprise'] }
];

export default function SpendForm() {
  const [teamSize, setTeamSize] = useState<number>(3);
  const [useCase, setUseCase] = useState<string>('coding');
  const [selectedTools, setSelectedTools] = useState<LocalTool[]>([]);
  const [loading, setLoading] = useState(false);
  
  // State to hold the backend calculation results
  const [auditResults, setAuditResults] = useState<AuditResults | null>(null);
  const [aiSummary, setAiSummary] = useState<string>('');

  // Local Storage persistence logic state synchronization
  useEffect(() => {
    const saved = localStorage.getItem('spendmint_draft_form');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTeamSize(parsed.teamSize || 3);
        setUseCase(parsed.useCase || 'coding');
        setSelectedTools(parsed.selectedTools || []);
      } catch (e) { console.error(e); }
    }
  }, []);

  const saveToLocal = (newSize: number, newUseCase: string, newTools: LocalTool[]) => {
    localStorage.setItem('spendmint_draft_form', JSON.stringify({
      teamSize: newSize, useCase: newUseCase, selectedTools: newTools
    }));
  };

  const handleAddTool = (toolId: string) => {
    if (selectedTools.some(t => t.toolId === toolId)) return;
    const defaultPlan = SUPPORTED_TOOLS.find(t => t.id === toolId)?.plans[1] || 'pro';
    const updated = [...selectedTools, { toolId, planId: defaultPlan, monthlySpend: 100, seats: teamSize }];
    setSelectedTools(updated);
    saveToLocal(teamSize, useCase, updated);
  };

  const handleUpdateTool = (index: number, key: keyof LocalTool, value: any) => {
    const updated = [...selectedTools];
    updated[index] = { ...updated[index], [key]: value };
    setSelectedTools(updated);
    saveToLocal(teamSize, useCase, updated);
  };

  const handleRemoveTool = (index: number) => {
    const updated = selectedTools.filter((_, i) => i !== index);
    setSelectedTools(updated);
    saveToLocal(teamSize, useCase, updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTools.length === 0) return alert('Please input at least one software tool subscription asset.');
    setLoading(true);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teamSize, primaryUseCase: useCase, tools: selectedTools })
      });
      
      const json = await res.json();
      
      if (res.ok && json.results) {
        setAuditResults(json.results);
        setAiSummary(json.aiSummary || '');
      } else {
        alert(json.error || 'Server calculation failure.');
      }
    } catch (err) {
      console.error(err);
      alert('Internal calculation dispatch runtime error.');
    } finally {
      setLoading(false);
    }
  };

  // If results are available, render the beautiful custom report view dashboard directly on screen
  if (auditResults) {
    return (
      <div className="space-y-8 bg-[#18181b] border border-zinc-800 p-8 rounded-xl shadow-2xl animate-fadeIn">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Spend Optimization Analysis</h2>
            <p className="text-xs text-zinc-400 font-mono mt-1">ID: Verified Production Run</p>
          </div>
          <button 
            onClick={() => setAuditResults(null)}
            className="text-xs bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-3 py-1.5 rounded-lg text-zinc-300 transition"
          >
            ← Back to Editor
          </button>
        </div>

        {/* Highlight Score Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#09090b] border border-zinc-800 p-5 rounded-xl">
            <span className="block text-xs font-mono text-zinc-500 uppercase tracking-wider">Current Monthly Waste</span>
            <span className="block text-3xl font-extrabold text-rose-500 mt-1">
              ${auditResults.totalCurrentSpend}
            </span>
          </div>
          <div className="bg-[#09090b] border border-zinc-800 p-5 rounded-xl border-l-4 border-l-emerald-500">
            <span className="block text-xs font-mono text-zinc-500 uppercase tracking-wider">Potential Monthly Savings</span>
            <span className="block text-3xl font-extrabold text-emerald-400 mt-1">
              ${auditResults.totalMonthlySavings}
            </span>
          </div>
        </div>

        {/* Consultation CTA if threshold is met */}
        {auditResults.requiresConsultation && (
          <div className="bg-emerald-950/30 border border-emerald-500/30 p-4 rounded-xl flex items-center justify-between">
            <p className="text-xs text-emerald-400 font-mono">
              🚀 High Volume Target Identified. Enterprise annual savings projection exceeds ${auditResults.totalAnnualSavings}.
            </p>
            <button className="bg-emerald-500 text-black text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-400 transition">
              Book Credex Consultation
            </button>
          </div>
        )}

        {/* AI Insight Summaries block */}
        <div className="bg-[#09090b] border border-zinc-800 p-5 rounded-xl space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-emerald-500 font-semibold">Credex Optimization Insight</span>
          <p className="text-sm text-zinc-300 leading-relaxed">
            {aiSummary || `Your operational profiling identifies an immediate opportunity to prune duplicate subscription footprints. Stripping cross-functional redundancies shifts your bottom line capital back into engineering velocity.`}
          </p>
        </div>

        {/* Detailed Recommendations Matrix Grid */}
        <div className="space-y-4">
          <span className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Algorithmic Action Plan</span>
          <div className="overflow-x-auto border border-zinc-800 rounded-xl">
            <table className="w-full text-left text-xs text-zinc-300 bg-[#09090b]">
              <thead className="bg-zinc-900 font-mono uppercase text-zinc-500 border-b border-zinc-800">
                <tr>
                  <th className="p-4">Platform Asset</th>
                  <th className="p-4">Action Plan</th>
                  <th className="p-4 text-right">Optimization Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {auditResults.recommendations?.map((rec, i) => {
                  // Clean contextual actions based on savings criteria
                  const hasSavings = rec.savings > 0;
                  const isCancelled = rec.recommendedPlan === 'none';
                  const actionLabel = isCancelled ? 'CANCEL' : hasSavings ? 'OPTIMIZE' : 'KEEP';

                  return (
                    <tr key={i} className="hover:bg-zinc-900/40 transition">
                      <td className="p-4 font-bold text-white uppercase">{rec.toolId}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wide mr-2 ${
                          actionLabel === 'CANCEL' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                          actionLabel === 'OPTIMIZE' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                          'bg-zinc-800 text-zinc-400 border border-zinc-700/50'
                        }`}>
                          {actionLabel}
                        </span>
                        <span className="text-zinc-400 text-xs">{rec.reason}</span>
                      </td>
                      <td className="p-4 text-right font-mono font-bold text-zinc-400">
                        ${rec.currentSpend} → <span className="text-emerald-400">${rec.recommendedSpend}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-[#18181b] border border-zinc-800 p-8 rounded-xl shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-mono tracking-wider text-zinc-400 uppercase mb-2">Internal Team Footprint (Seats)</label>
          <input 
            type="number" min="1" required value={teamSize}
            className="w-full bg-[#09090b] border border-zinc-800 rounded-lg h-11 px-4 text-white focus:outline-none focus:border-emerald-500"
            onChange={(e) => { setTeamSize(Number(e.target.value)); saveToLocal(Number(e.target.value), useCase, selectedTools); }}
          />
        </div>
        <div>
          <label className="block text-xs font-mono tracking-wider text-zinc-400 uppercase mb-2">Primary Core Engineering Use-Case</label>
          <select 
            value={useCase} className="w-full bg-[#09090b] border border-zinc-800 rounded-lg h-11 px-4 text-white focus:outline-none focus:border-emerald-500"
            onChange={(e) => { setUseCase(e.target.value); saveToLocal(teamSize, e.target.value, selectedTools); }}
          >
            <option value="coding">Full-Stack Engineering & Development</option>
            <option value="writing">Content Generation / Marketing Copy</option>
            <option value="data">Data Science / ML Pipeline Architectures</option>
            <option value="mixed">Mixed Multidisciplinary Workspace Team</option>
          </select>
        </div>
      </div>

      <div className="border-t border-zinc-800/60 pt-6">
        <label className="block text-xs font-mono tracking-wider text-zinc-400 uppercase mb-4">Select Active Infrastructure Subscriptions</label>
        <div className="flex flex-wrap gap-2 mb-6">
          {SUPPORTED_TOOLS.map(t => (
            <button
              key={t.id} type="button" onClick={() => handleAddTool(t.id)}
              disabled={selectedTools.some(st => st.toolId === t.id)}
              className="bg-[#09090b] hover:bg-zinc-800 disabled:opacity-40 border border-zinc-800 text-xs px-4 py-2.5 rounded-lg text-zinc-200 transition"
            >
              + {t.name}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {selectedTools.map((tool, idx) => {
            const config = SUPPORTED_TOOLS.find(t => t.id === tool.toolId);
            return (
              <div key={idx} className="bg-[#09090b] border border-zinc-800 p-4 rounded-xl flex flex-wrap gap-4 items-center justify-between">
                <span className="font-bold text-sm text-emerald-400 min-w-[100px]">{config?.name}</span>
                <select
                  value={tool.planId} className="bg-zinc-900 border border-zinc-800 rounded px-2 h-9 text-xs text-white"
                  onChange={(e) => handleUpdateTool(idx, 'planId', e.target.value)}
                >
                  {config?.plans.map(p => <option key={p} value={p}>{p.toUpperCase()}</option>)}
                </select>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-zinc-500">Seats:</span>
                  <input 
                    type="number" min="1" value={tool.seats} className="w-16 bg-zinc-900 border border-zinc-800 rounded px-2 h-9 text-xs text-center text-white"
                    onChange={(e) => handleUpdateTool(idx, 'seats', Number(e.target.value))}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-zinc-500">Monthly Bill ($):</span>
                  <input 
                    type="number" min="0" value={tool.monthlySpend} className="w-24 bg-zinc-900 border border-zinc-800 rounded px-2 h-9 text-xs text-center text-white"
                    onChange={(e) => handleUpdateTool(idx, 'monthlySpend', Number(e.target.value))}
                  />
                </div>
                <button 
                  type="button" onClick={() => handleRemoveTool(idx)}
                  className="text-zinc-500 hover:text-rose-400 transition text-xs font-mono"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="submit" disabled={loading}
        className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-[#09090b] font-bold rounded-lg tracking-wide shadow-lg transition"
      >
        {loading ? 'Executing Optimization Algorithms...' : 'Generate Spend Alignment Audit →'}
      </button>
    </form>
  );
}
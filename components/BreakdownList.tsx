import React from 'react';
import { ToolRecommendation } from '@/lib/auditEngine';

interface ListProps {
  items: ToolRecommendation[];
}

export default function BreakdownList({ items }: ListProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold mb-2">Granular Line-Item Optimization Vector Matrix</h3>
      {items.map((item, idx) => (
        <div key={idx} className="bg-[#18181b] border border-zinc-800 p-6 rounded-xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between transition-all hover:border-zinc-700">
          <div className="space-y-1 max-w-xl">
            <div className="flex items-center gap-3">
              <span className="text-base font-bold text-white capitalize">{item.toolId} Audit</span>
              {item.savings > 0 ? (
                <span className="text-xs bg-rose-500/10 text-rose-400 font-mono px-2 py-0.5 rounded border border-rose-500/20">
                  Overspending Detected
                </span>
              ) : (
                <span className="text-xs bg-emerald-500/10 text-emerald-400 font-mono px-2 py-0.5 rounded border border-emerald-500/20">
                  Optimized
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">{item.reason}</p>
          </div>
          <div className="text-right min-w-[140px] w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-zinc-800 flex md:flex-col justify-between items-center md:items-end">
            <span className="text-xs font-mono text-zinc-500 block md:hidden">Action Potential:</span>
            <div>
              <span className="text-xs font-mono text-zinc-400 block">Current: ${item.currentSpend}/mo</span>
              <span className="text-sm font-bold text-emerald-400 block mt-0.5">Recommended Plan: {item.recommendedPlan.toUpperCase()}</span>
              {item.savings > 0 && (
                <span className="text-xs font-semibold text-rose-400 block mt-1">Saves ${item.savings}/mo</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
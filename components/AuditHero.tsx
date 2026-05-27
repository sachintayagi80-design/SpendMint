import React from 'react';

interface HeroProps {
  monthly: number;
  annual: number;
  initial: number;
}

export default function AuditHero({ monthly, annual, initial }: HeroProps) {
  return (
    <div className="bg-gradient-to-br from-zinc-900 via-[#18181b] to-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl text-center mb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400" />
      <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
        Audit Evaluation Dispatched
      </span>
      <h2 className="text-zinc-400 text-sm font-medium mt-6 uppercase tracking-wider">Total Identified Inefficiency Footprint</h2>
      <div className="text-5xl md:text-6xl font-black text-white my-4 tracking-tight">
        ${monthly.toLocaleString()}<span className="text-lg font-normal text-zinc-500">/mo</span>
      </div>
      <p className="text-zinc-400 text-sm">
        Compounding to an annual overhead resource waste calculation of <span className="text-emerald-400 font-bold">${annual.toLocaleString()}/yr</span> against an baseline run-rate of ${initial.toLocaleString()}/mo.
      </p>
    </div>
  );
}
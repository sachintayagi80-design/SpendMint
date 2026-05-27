export interface ToolInput {
  toolId: string;
  planId: string;
  monthlySpend: number;
  seats: number;
}

export interface AuditInput {
  teamSize: number;
  primaryUseCase: 'coding' | 'writing' | 'data' | 'research' | 'mixed';
  tools: ToolInput[];
}

export interface ToolRecommendation {
  toolId: string;
  currentSpend: number;
  recommendedPlan: string;
  recommendedSpend: number;
  savings: number;
  reason: string;
}

export interface AuditResult {
  totalCurrentSpend: number;
  totalRecommendedSpend: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  recommendations: ToolRecommendation[];
  requiresConsultation: boolean;
}

export function runSpendAudit(input: AuditInput): AuditResult {
  let totalCurrentSpend = 0;
  const recommendations: ToolRecommendation[] = [];

  for (const tool of input.tools) {
    totalCurrentSpend += tool.monthlySpend;
    let recommendedPlan = tool.planId;
    let recommendedSpend = tool.monthlySpend;
    let reason = "Your plan tier is optimal for your current seat distribution.";

    // Logic Rule 1: Mismatched seat thresholds (e.g., Team plans with too few users)
    if (tool.toolId === 'claude' && tool.planId === 'team' && tool.seats < 5) {
      recommendedPlan = 'pro';
      recommendedSpend = tool.seats * 20;
      reason = `Claude Team plans require a 5-seat minimum payment. Downsizing to Pro individual seats saves $${tool.monthlySpend - recommendedSpend}/mo.`;
    }
    
    if (tool.toolId === 'chatgpt' && tool.planId === 'team' && tool.seats < 2) {
      recommendedPlan = 'plus';
      recommendedSpend = 20;
      reason = "ChatGPT Team requires a 2-seat minimum. Reverting to a standalone Plus subscription satisfies single-user workflows.";
    }

    // Logic Rule 2: Overlapping feature footprints (e.g., Cursor + Copilot)
    const hasCursor = input.tools.some(t => t.toolId === 'cursor');
    if (tool.toolId === 'copilot' && hasCursor && input.primaryUseCase === 'coding') {
      recommendedPlan = 'none';
      recommendedSpend = 0;
      reason = "Cursor contains native individual completions. Eliminating redundant GitHub Copilot seats avoids overlap.";
    }

    // Logic Rule 3: Retail vs. Credex secondary market credits
    if (tool.monthlySpend > 200) {
      recommendedSpend = Math.round(tool.monthlySpend * 0.70); // Assume a standard 30% discount via Credex
      reason = `Your enterprise seat consumption qualifies for direct secondary infrastructure credits, shaving 30% off retail costs.`;
    }

    const savings = tool.monthlySpend - recommendedSpend;

    recommendations.push({
      toolId: tool.toolId,
      currentSpend: tool.monthlySpend,
      recommendedPlan,
      recommendedSpend,
      savings: savings > 0 ? savings : 0,
      reason
    });
  }

  const totalRecommendedSpend = recommendations.reduce((acc, curr) => acc + curr.recommendedSpend, 0);
  const totalMonthlySavings = recommendations.reduce((acc, curr) => acc + curr.savings, 0);
  const totalAnnualSavings = totalMonthlySavings * 12;

  // Credex trigger threshold ($500/mo savings requires high-prominence consultation CTA)
  const requiresConsultation = totalMonthlySavings >= 500;

  return {
    totalCurrentSpend,
    totalRecommendedSpend,
    totalMonthlySavings,
    totalAnnualSavings,
    recommendations,
    requiresConsultation
  };
}
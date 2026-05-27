import { describe, test, expect } from '@jest/globals';
import { runSpendAudit, AuditInput } from '../lib/auditEngine';

describe('SpendMint Algorithmic Audit Calculation Core Rule Suite', () => {
  
  test('Rule 1: Should downgrade Claude Team tier to Pro when seat boundaries scale beneath 5 user allocations', () => {
    const input: AuditInput = {
      teamSize: 3,
      primaryUseCase: 'mixed',
      tools: [
        { toolId: 'claude', planId: 'team', monthlySpend: 150, seats: 3 } // 3 seats on Team costing $150 total
      ]
    };

    const results = runSpendAudit(input);
    const targetRec = results.recommendations.find(r => r.toolId === 'claude');

    expect(targetRec?.recommendedPlan).toBe('pro');
    expect(targetRec?.recommendedSpend).toBe(60); // 3 seats * $20 individual retail
    expect(results.totalMonthlySavings).toBe(90);
  });

  test('Rule 2: Should flag ChatGPT Team structures with under-allocated single seats down to Plus', () => {
    const input: AuditInput = {
      teamSize: 1,
      primaryUseCase: 'writing',
      tools: [
        { toolId: 'chatgpt', planId: 'team', monthlySpend: 30, seats: 1 }
      ]
    };

    const results = runSpendAudit(input);
    const targetRec = results.recommendations.find(r => r.toolId === 'chatgpt');

    expect(targetRec?.recommendedPlan).toBe('plus');
    expect(targetRec?.recommendedSpend).toBe(20);
    expect(results.totalMonthlySavings).toBe(10);
  });

  test('Rule 3: Should strip out redundant GitHub Copilot seats completely if the workspace relies natively on Cursor IDE patterns', () => {
    const input: AuditInput = {
      teamSize: 4,
      primaryUseCase: 'coding',
      tools: [
        { toolId: 'cursor', planId: 'pro', monthlySpend: 80, seats: 4 },
        { toolId: 'copilot', planId: 'business', monthlySpend: 76, seats: 4 }
      ]
    };

    const results = runSpendAudit(input);
    const copilotRec = results.recommendations.find(r => r.toolId === 'copilot');

    expect(copilotRec?.recommendedPlan).toBe('none');
    expect(copilotRec?.recommendedSpend).toBe(0);
    expect(copilotRec?.savings).toBe(76);
  });

  test('Rule 4: Should run direct 30% discount calculations against High Volume Enterprise tools using secondary infrastructure credits models', () => {
    const input: AuditInput = {
      teamSize: 50,
      primaryUseCase: 'mixed',
      tools: [
        { toolId: 'cursor', planId: 'enterprise', monthlySpend: 2000, seats: 50 }
      ]
    };

    const results = runSpendAudit(input);
    const cursorRec = results.recommendations.find(r => r.toolId === 'cursor');

    expect(cursorRec?.recommendedSpend).toBe(1400); // $2000 * 0.70 applied discount
    expect(results.totalMonthlySavings).toBe(600); // Saves $600/mo
    expect(results.requiresConsultation).toBe(true); // $600 savings safely triggers consultation threshold (>= $500)
  });

  test('Rule 5: Should pass through true accuracy assertions without inventing artificial parameters for optimized systems', () => {
    const input: AuditInput = {
      teamSize: 2,
      primaryUseCase: 'research',
      tools: [
        { toolId: 'cursor', planId: 'pro', monthlySpend: 40, seats: 2 }
      ]
    };

    const results = runSpendAudit(input);
    expect(results.totalMonthlySavings).toBe(0);
    expect(results.requiresConsultation).toBe(false);
  });
});
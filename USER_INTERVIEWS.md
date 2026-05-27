# SpendMint — Product Discovery & User Interview Insights

The following actionable insights were gathered from qualitative discovery interviews conducted with mid-market engineering leads, startup founders, and technical managers.

---

## Interview 1: Technical Co-Founder (12-Person Engineering Team)
* **Core Pain Point:** Paid out thousands for overlapping AI code assistants because individual engineers preferred different extensions, causing systemic bill padding.
* **User Quote:** *"We look at our automated corporate credit card statements at the end of the month and realize we paid for Copilot and Cursor licenses for the exact same developer footprint."*
* **Engineering Translation:** Prioritize a logic detection rule inside `lib/auditEngine.ts` that specifically evaluates cross-tool redundancy patterns (e.g., flag and cancel Copilot if Cursor is active under an engineering use case).

---

## Interview 2: VP of Product / Engineering Manager (45-Person Multi-Team Org)
* **Core Pain Point:** Teams routinely upgrade to "Team" tiers to test specific workspace or collaboration features, then forget to scale down when project sizes decrease.
* **User Quote:** *"We spun up a team workspace for a short-term sprint with 3 users, but the vendor charges us a flat baseline payment for a minimum of 5 seats regardless. We are paying for empty seats."*
* **Engineering Translation:** Build an edge-case parser that checks tool counts against vendor minimum requirements. For example, if a team has fewer than 5 seats on a Claude Team plan, recommend downgrading to Pro individual subscriptions to instantly save capital.

---

## Summary of Actionable Feature Matrix Derived:
1. **Dynamic Local Persistence:** Interviewees emphasized that interruptions happen constantly mid-audit. The app must implement auto-saving state logic to restore progress instantly.
2. **Consultation Escalation Threshold:** For high-volume waste profiles (exceeding $500/mo in savings), technical stakeholders requested a streamlined booking mechanism to coordinate bulk licensing custom pricing.
---
title: "The agentic SDET: testing systems that can take action"
description: "A practical starting point for evaluating AI agents through task outcomes, tool boundaries and repeatable scenarios."
category: Intelligence
date: 2026-12-19
featured: true
tags: [AI, Agents, Evaluation]
---
Traditional assertions are not enough for systems that generate variable outputs and choose tools dynamically. Testing an agent means examining the outcome and the actions used to reach it.

## Define the evaluation contract

Start with a small set of representative tasks. For each, define the starting state, available tools, acceptable outcomes, and actions that must never occur. Use synthetic fixtures and isolated environments so repeated runs do not affect real users.

For a support agent, a valid outcome might be a correct answer grounded in a mock knowledge base. An invalid outcome could include modifying an account without authorization.

## Evaluate behavior, not just text

A text match misses important failures. Consider a deterministic evaluator alongside human-reviewed quality criteria.

```typescript
type Run = { completed: boolean; unauthorizedActions: number };

export function passes(run: Run): boolean {
  return run.completed && run.unauthorizedActions === 0;
}
```

This simplified gate is only a starting point; production evaluations may need trace inspection, evidence checks, and robust detection of side effects.

## Treat variance as a test dimension

Run the same scenarios multiple times when outputs can vary. Track the success proportion and uncertainty rather than treating a single successful response as proof of reliability. Include adversarial inputs and unexpected tool responses.

## Build a feedback loop

Version your prompts, model configurations and evaluation datasets. Review failures by category and prioritize fixes that reduce genuine user risk. An agent evaluation suite should evolve as quickly as the agent itself.

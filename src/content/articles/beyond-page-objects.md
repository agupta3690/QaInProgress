---
title: "Beyond the Page Object Model: designing resilient Playwright frameworks"
description: "Organise test code around user journeys, reusable fixtures and clear assertions — not just page classes."
category: Automate
date: 2026-12-20
tags: [Playwright, TypeScript, Framework Design]
featured: false
---
Page objects can be a useful abstraction, but a framework is more than a collection of classes. The goal is to make a test express a business expectation clearly while keeping the details of setup, navigation and interaction manageable.

## Separate intent from mechanics

A good test should tell you what broke before you open its implementation. Keep assertions about the user journey near the test, and encapsulate repetitive interactions in small components or fixtures. Avoid generic wrappers that obscure Playwright's built-in waiting and locator behavior.

```typescript
import { test, expect } from '@playwright/test';

test('search shows matching products', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('searchbox').fill('coffee');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('heading', { name: 'Results' }))
    .toBeVisible();
});
```

This example assumes an application with those accessible names. In a real suite, assert a meaningful matching product as well as the results heading.

## Build with fixtures

Use fixtures for controlled prerequisites such as authentication state or isolated test data. Keep setup explicit, ensure clean-up is reliable, and avoid sharing mutable state across parallel tests.

- Prefer stable role and label locators.
- Use test IDs when accessible selectors are not available.
- Treat arbitrary sleeps as a signal to inspect the application's readiness conditions.
- Collect traces on failed tests and review recurring failures.

## Know when to abstract

Extract repeated patterns only after their purpose is understood. A component object for a reusable date picker may be valuable; a universal click helper that hides every interaction usually is not.

Measure progress through failure diagnosis time, flake rate and feedback latency, not the number of page classes created.

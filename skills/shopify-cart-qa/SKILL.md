---
name: shopify-cart-qa
description: Review Shopify theme cart changes, quantity updates, cart drawers, line item properties and discount-related regressions. Use for cart bug reports or diffs affecting cart behavior, not unrelated storefront changes.
---

# Shopify cart QA

Default to review-only; edit only if the user requests a fix. Use local fixtures or an explicitly authorized test store. Never mutate a live cart or checkout, deploy, or access customer data as part of this review.

1. Read the repo instructions, task, changed files, existing cart tests and relevant Shopify API docs. Establish expected behavior before judging the implementation.
2. Trace the UI event through the request, response and rendered cart. Identify whether the target is a variant ID, line position or current line item key. Distinct lines can share a variant ID; keys can change when line characteristics change.
3. Choose applicable regression cases: identical variants with different properties or selling plans, removal at quantity zero, rejected or adjusted quantities, rapid requests returning out of order, and cart totals/sections reflecting the returned state. Inapplicable cases need not be tested; explain omissions.
4. Run existing safe, local tests. For a suspected regression, reproduce with a minimal synthetic fixture where feasible; verify a test fails for the faulty behavior and passes for the correction. Do not invent test output or equate a mock with a live store.
5. Report confirmed findings first with severity, file/line, expected vs actual, reproduction and impact. Separate hypotheses, commands and results, untested paths, and suggested next steps. A green local suite is not approval to deploy.

# Agent Skills

Practical, reusable workflows for AI coding agents. Small skills, explicit boundaries, reproducible tests.

Companion repository for [Engineering Notes by Rene Fengler](https://renefengler.dev/blog/).

## Available skills

| Skill | Purpose | Example |
|---|---|---|
| [Shopify cart QA](skills/shopify-cart-qa/SKILL.md) | Review cart changes and report reproducible regressions | [Synthetic cart fixture](examples/shopify-cart-qa/) |

## Install

Review the skill before installing it. From your project, copy the `skills/shopify-cart-qa` folder into `.claude/skills/` for Claude Code or `.agents/skills/` for Codex. Start a fresh session and explicitly invoke `/shopify-cart-qa` or `$shopify-cart-qa`, respectively.

Example request: "Review this cart drawer diff for regressions. Stay review-only and use local tests."

## Reproduce the example

Node.js 20+ (no npm install or network access required).

```sh
# Intended failure: two tests catch the regression
CART_IMPL=variant node --test examples/shopify-cart-qa/demo/cart.test.mjs
# Corrected behavior: all three tests pass
node --test examples/shopify-cart-qa/demo/cart.test.mjs
```

The example is synthetic; it does not connect to Shopify or use production code or customer data. Local test results are not a live store or cross-agent benchmark. See the [complete walkthrough](https://renefengler.dev/blog/claude-code-skills/).

## Principles

- Make review and modification permissions explicit.
- Prefer reproducible evidence over confident summaries.
- Keep secrets, live mutations and deployment outside skill scope.
- Test the workflow, not just its formatting.

[Read Engineering Notes](https://renefengler.dev/blog/)

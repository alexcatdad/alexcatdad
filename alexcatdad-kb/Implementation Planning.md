---
title: Implementation Planning
tags:
  - alexcatdad
  - kb
  - planning
aliases:
  - Delivery Planning
  - Execution Strategy
---

# Implementation Planning

The execution strategy for turning repo truth into delivery.

## Planning Philosophy

Implementation should follow four rules:

1. prefer repo-local docs over invention
2. keep the knowledge base current as part of delivery
3. validate important behavior, not only happy-path demos
4. keep current-state truth separate from deep product or architecture docs

## Source Of Truth Model

Use these layers together:

1. `README.md` when present for overview
2. `CLAUDE.md` and `AGENTS.md` for agent guidance
3. `docs/`, specs, manifests, or plans when present for deeper canonical truth
4. the knowledge base for navigation, readiness, blockers, and decisions

## Slice Definition

A good execution slice should leave behind:

- a clear user or operator outcome
- verification appropriate to the risk
- updated decision, readiness, or blocker notes when the work changes repo truth

## Website rollout

Keep project sources in their own repositories. Follow the [migration guide](https://github.com/alexcatdad/ci-actions#move-a-github-pages-site-to-workers-static-assets). Verify an automatic build of the exact deploy commit and check assets and deep links before enabling legacy redirects.

## Profile delivery

Maintain the [JSON profile](../resume.json) and [attachment prompt](../prompt.md) together. Regenerate the five public views with `bun run generate` and test the versioned prompt in a fresh Gemini Auto chat. Use the [release guide](../RESUME.md) to prepare a version with a copyable prompt and tagged links. Draft edits stay separate from released versions. Website integration is a separate step.

## Success Criteria

Planning is doing its job if:

- contributors know what to read first
- important blockers are explicit
- release or production gaps are visible without chat archaeology


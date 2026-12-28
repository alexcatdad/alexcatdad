---
title: Decision Log
tags:
  - alexcatdad
  - kb
  - decisions
aliases:
  - ADR Log
  - Decision Register
---

# Decision Log

The running log of decisions that materially affect `alexcatdad`.

## 2026-12-28 · Five linked résumé sections

Generate Profile, Experience, Leadership, Projects and Skills from `resume.json`. Check the generated files into each release tag for direct raw links. Keep the complete attachment for source inspection, deeper project evidence and assistants that cannot browse. This updates the single-link delivery described below. See the [release guide](../RESUME.md).

## 2026-12-28 · Behavioral interview answers

Use a documented workplace example for questions about team behavior. When an essential detail is missing, explain the gap and ask a follow-up. A personal project, a communication preference or an incident fix alone cannot establish unprompted initiative on a team. See [[Human Input Checklist#Recruiter feedback]].

## 2026-12-28 · Public profiles and hosting

Professional facts and project descriptions live in [resume.json](../resume.json). GitHub and [escu.dev](https://escu.dev/) each have a handwritten introduction and their own project selection. GitHub uses the developer contact address and Instagram. The portfolio and résumé use the professional address. Invite direct contact without publishing availability. Leave an unconfirmed contract end undated.

Each project owns its site source. The [shared deployment workflow](https://github.com/alexcatdad/ci-actions#publish-a-tested-static-site-to-cloudflare) publishes tested assets to a deploy branch for Cloudflare Workers Builds. Keep old Pages addresses working through cutover.

## 2026-12-17 · Portfolio integration

The portfolio consumes a reviewed résumé tag from this repository. Run `bun run resume:sync <tag>` in `alexcatdad.github.io` to refresh its public JSON, prompt template and checksums together. The portfolio adapts the attachment prompt for a single paste containing the full JSON. A profile release and a website deployment remain separate steps.

## 2026-12-17 · Portable profile

Publish the profile and prompt together as immutable GitHub releases with signed `resume-vMAJOR.MINOR.PATCH` tags. The release page and `prompt.txt` point to the tagged `resume.json`. Project evidence stays tied to the source revisions. The JSON Resume schema version is independent. Keep the workflow read-only and model evaluations opt-in. See the [release guide](../RESUME.md).

## How To Use This Note

- add an entry when a decision changes architecture, delivery posture, source-of-truth policy, or release posture
- include the decision, why it was made, and what it implies
- link the deeper canonical doc when one exists


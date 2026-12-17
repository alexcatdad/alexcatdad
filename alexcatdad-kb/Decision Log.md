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

## 2026-12-17 · Portfolio integration

The portfolio consumes a reviewed résumé tag from this repository. Run `bun run resume:sync <tag>` in `alexcatdad.github.io` to refresh its public JSON, prompt template and checksums together. The portfolio adapts the attachment prompt for a single paste containing the full JSON. A profile release and a website deployment remain separate steps.

## 2026-12-17 · Portable profile

Publish the profile and prompt together as immutable GitHub releases with signed `resume-vMAJOR.MINOR.PATCH` tags. The release page and `prompt.txt` point to the tagged `resume.json`. Project evidence stays tied to the source revisions. The JSON Resume schema version is independent. Keep the workflow read-only and model evaluations opt-in. See the [release guide](../RESUME.md).

## How To Use This Note

- add an entry when a decision changes architecture, delivery posture, source-of-truth policy, or release posture
- include the decision, why it was made, and what it implies
- link the deeper canonical doc when one exists


---
title: Production Readiness Next Steps
tags:
  - alexcatdad
  - kb
  - prod
aliases:
  - Production Push Checklist
  - Prod Readiness Checklist
---

# Production Readiness Next Steps

The focused checklist for getting `alexcatdad` from “working enough to demo” to “honestly trustworthy to use or release.”

> [!important]
> Keep this note short, prioritized, and honest.

## Public profiles

- [x] Verify matching résumé and prompt hashes in the v1.0.1 portfolio snapshot, the portfolio redirect and USB Boop.
- [x] Verify [résumé v1.0.2](https://github.com/alexcatdad/alexcatdad/releases/tag/resume-v1.0.2) after [tag validation](https://github.com/alexcatdad/alexcatdad/actions/runs/52290089603). Both anonymous downloads match the attested files.
- [x] Match the [portfolio deployment](https://github.com/alexcatdad/alexcatdad.github.io/actions/runs/52290506212) to the Cloudflare build of `46a2aa8da06d`. Check the live project selection, direct contact link, work and print dates, and legacy query and fragment forwarding.
- [x] Configure one deploy-only Workers Builds trigger per project. Check the first automatic build before binding each custom domain.
- [x] Verify HTTPS and Pages redirects with query strings and fragments for [My Mac CI](https://my-mac-ci.escu.dev/), [Paw Proxy](https://paw-proxy.escu.dev/), [PR Nanny](https://pr-nanny.escu.dev/), [Purrlucent](https://purrlucent.escu.dev/), [Cat Tower](https://cat-tower-game.escu.dev/) and [Scratchpad docs](https://scratchpad.escu.dev/). Check the shared app icons, Storybook links, game startup and installation guide.
- [ ] Verify the EU E-Invoice Canonical deployment and legacy HTML routes. Preserve the existing schema identifiers and compare the schema files at both origins.

## Priority Order

### 1. Core correctness

- [ ] Confirm the most important user-facing or operator-facing workflows behave correctly
- [ ] Close the biggest reliability or correctness gaps still known in the repo

### 2. Operational confidence

- [ ] Make sure debugging, status, or observability surfaces are good enough for real use
- [ ] Document any heavy verification or release checks that matter before wider use

### 3. Release confidence

- [ ] Confirm docs match shipped behavior
- [ ] Confirm what still blocks a broader rollout, release, or recommendation

## Résumé release

- [x] Validate the local profile and exercise both provider CLIs at low and medium effort.
- [x] Check the 15 public project URLs and 53 pinned file references for the 17 December 2026 profile. Verify that text-only models can return the repository and both sign-in tests.
- [x] Check one-page document generation and extracted text locally. Keep model logs, role-specific availability and application drafts outside published files.
- [x] Verify immutable releases are enabled. Test versioned link generation and rejection of mismatched public files.
- [x] [Résumé v1.0.0](https://github.com/alexcatdad/alexcatdad/releases/tag/resume-v1.0.0) passed [main CI](https://github.com/alexcatdad/alexcatdad/actions/runs/50067472943) and [tag CI](https://github.com/alexcatdad/alexcatdad/actions/runs/50067493691). The release attestation covers both verified files. Anonymous downloads match the source, and the rendered prompt matches the asset.
- [x] Test direct retrieval and the attachment fallback. A fresh agent retrieved the tagged JSON and produced a one-page CV. A summary-only browser required the JSON attachment. Repeat both checks using the [release guide](../RESUME.md) for future versions.

## Production Exit Criteria

The repo is ready for a broader push when:

- [ ] critical workflows are trustworthy
- [ ] the biggest operational gaps are closed or explicitly accepted
- [ ] release blockers are visible and small enough to manage


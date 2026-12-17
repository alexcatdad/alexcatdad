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
- [ ] For each release, verify tag CI, retrieval, the prompt and both assets against the GitHub attestation using the [release guide](../RESUME.md).

## Production Exit Criteria

The repo is ready for a broader push when:

- [ ] critical workflows are trustworthy
- [ ] the biggest operational gaps are closed or explicitly accepted
- [ ] release blockers are visible and small enough to manage


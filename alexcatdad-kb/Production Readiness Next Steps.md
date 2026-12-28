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
- [ ] Verify HTTPS and legacy links for Cat Tower, EU E-Invoice Canonical, My Mac CI, Paw Proxy, PR Nanny, Purrlucent and Scratchpad docs.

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

- [x] Compare the [isolated source snapshot](https://github.com/alexcatdad/alexcatdad/tree/4ee39345068bf9457947b28119731e0b5cb022cc/snapshot) in six fresh Gemini Auto chats. All 12 public files matched local bytes. Count Asource pride, Technically Correct reporting scope, Symfony, WebSockets, negotiated speed, both named repository URLs and paid Swift scope. Direct links scored 8/8 for both formats. Combined Markdown scored 3/8 and the index alone 0/8. With workplace guidance, JSON scored 8/8 and Markdown 6/8 (two different repository URLs). Both guided answers flagged the missing initiative example. One trial per condition. This branch is separate from the released profile.
- [x] Verify the [generated preview](https://github.com/alexcatdad/alexcatdad/tree/35c73d24ae06d8db2234fb4d6fc4b61cc5a84fc4/sections) with six anonymous byte comparisons. The revised Gemini Auto interview retrieved all eight facts including both named project URLs. The standalone initiative answer acknowledged the gap and asked a follow-up. Earlier runs requested the attachment when browsing failed. The challenge and scale answers still supplied related examples.
- [x] Verify stale-file rejection, regeneration and seven release assets using a local test tag and simulated downloads.
- [x] Verify [résumé v1.0.3](https://github.com/alexcatdad/alexcatdad/releases/tag/resume-v1.0.3) at `7b90488` after [main CI](https://github.com/alexcatdad/alexcatdad/actions/runs/52337881911) and [tag CI](https://github.com/alexcatdad/alexcatdad/actions/runs/52337882020). All seven anonymous downloads match the attested assets. The release page matches the downloaded prompt, and its five direct links return the corresponding JSON files.

- [x] Exercise the revised attachment prompt with a fresh assistant. It identified Asource, separated management and technical ownership, and acknowledged gaps in initiative, missed deadlines and user counts.
- [x] On 28 December, compare inline inputs for the initiative question on GPT-6 Luna low. The original full request (12,664 tokens) returned a Scratchpad example. Minifying (10,293) and omitting projects and interests from the compact copy (4,800) still yielded tangential examples. These trials do not establish truncation.
- [x] Check the revised prompt with the full profile (12,843 input tokens per batch). GPT-6 Luna low and medium and GPT-6.2 Sol low passed initiative, proudest, challenge, scale, teams, incident and paidSwift once each. Luna sometimes omitted a follow-up on the challenge question. The API trials did not exercise link retrieval in free ChatGPT.
- [x] Test the published v1.0.3 prompt in three fresh Gemini Auto chats. The interview returned all eight facts. All three identified the missing workplace initiative evidence. The two-turn answer included unrelated workplace examples, the standalone follow-up assumed an example existed and the scale answer omitted a follow-up. Review [[Human Input Checklist#Recruiter feedback]] when adding workplace evidence.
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


# Using Alex’s profile

Open the [latest résumé release](https://github.com/alexcatdad/alexcatdad/releases/latest) and copy its prompt into a fresh conversation. The prompt links directly to Profile, Experience, Leadership, Projects and Skills from one tagged version. You can ask questions in your own language, compare a role or request a document. Only include information you have permission to share with your provider.

If your assistant cannot open GitHub or receives only a summary, attach `resume.json` from the same release. A summary can omit dates, project links and the distinction between team size and direct reports. For an attachment-only start, use the [attachment prompt](prompt.md) with the JSON file. You can read both files before using them.

- “What did Alex personally build at Conversy? What would you ask him about voice AI?”
- “Dig into Scratchpad. Link the repository and show me the tests for GitHub sign-in and passkeys. Which claims can you verify?”
- “Would you interview Alex for this job? Give me one reason, one uncertainty and a way to check it.”
- “Make me a one-page PDF for the hiring manager. Choose three relevant examples. Keep my assessment private.”

Check the source before forwarding an answer. Each public project’s `url` opens the repository. Its `custom.evidence` and optional `custom.readme` link to specific revisions of code, tests or documentation. Ask for research to inspect them with a browser-enabled assistant. A text-only assistant can point you to the links. Employment and communication preferences are Alex’s account. For a behavioral interview, ask what happened on a specific team. If the profile lacks an example, use the follow-up question with Alex directly. The assistant cannot agree to terms on his behalf.

For a specific snapshot, share the release page with its version in the URL. The latest link is for discovering newer versions. A prompt copied from an older release will continue to request the same data.

## Maintaining the profile

Edit the standard [JSON Resume](https://jsonresume.org/) fields first. Use `custom` for context such as team sizes, planned work, communication and engagement preferences. Keep commercial terms, sensitive anecdotes, client internals and agent instructions out of the JSON. For package download counts, keep the exact date range and registry source. A download count alone cannot establish numbers of users or active installations.

Review the modification date, work preferences and contract status together. Put an actual end in `work[].endDate` only after it is confirmed. Update the profile, [question bank](scripts/questions.ts), [scenario dates](scripts/scenario.ts) and [fictional posting](scripts/role.md) together when the facts change. CI validates each project evidence URL against its repository and full commit hash. Open the linked lines to check that they still support the claim.

Edit `resume.json` as the source of truth. Run the [generator](scripts/sections.ts) and commit the five files in `sections/` alongside the source. The full attachment retains the complete list of project evidence links. The release prompt uses direct links because a browser may truncate a long file or skip links in an index. Keep the attachment sentence in `prompt.md` compatible with the portfolio’s inline prompt.

Use Bun 1.4.5 from the repository root.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run generate
bun run generate --check
bun run check
```

Pull requests, main pushes and résumé tags run these checks without API keys. The official JSON Resume validator is locked to 1.11.0. The checks also cover required profile content, consistency, likely private data, versioned prompt links and the evaluation scorer.

## Publishing a version

Keep editing the source on a branch. Use a new signed tag for each public snapshot. The tag names the profile and prompt together. The schema version in `resume.json` tracks JSON Resume separately. GitHub immutable releases lock the tag and assets after publication. The seven release assets include the full JSON, the five section files and the prompt.

From the reviewed commit, choose an unused version in the form `resume-vMAJOR.MINOR.PATCH`. The version below is an example.

```sh
tag=resume-v1.0.3
bun run check
bun scripts/prompt.ts "$tag"
git tag -s "$tag" -m "Alex Alexandrescu résumé $tag"
git push origin "refs/tags/$tag"
```

The tag job compares all six public JSON files with the checkout and previews the release in the workflow summary. Prepare the same files locally from the tagged checkout. The command checks the tag, source files and public JSON. The generated directory is ignored by Git.

```sh
bun scripts/prompt.ts "$tag" --prepare
dir="output/release/$tag"
gh release create "$tag" --verify-tag --draft --title "Alex Alexandrescu · $tag" \
  --notes-file "$dir/release.md" "$dir"/{resume,profile,experience,leadership,projects,skills}.json "$dir/prompt.txt"
```

Check the draft, all seven files and the tag CI result before publishing. Check that release immutability is enabled in the repository settings. Publish the exact draft, then verify the assets against GitHub’s attestation.

```sh
gh release edit "$tag" --draft=false --latest
gh release verify "$tag"
for file in "$dir"/{resume,profile,experience,leadership,projects,skills}.json "$dir/prompt.txt"; do
  gh release verify-asset "$tag" "$file"
done
```

## Testing with real models

The following commands **send the entire current profile and prompt to external providers** and may incur charges. Use a reviewed checkout and an authenticated OpenAI CLI (`openai`) or Anthropic CLI (`ant`). There is no agent harness, local memory, web access or tool execution in the model request.

```sh
# One model, one effort, one question
bun run evaluate gpt-6-luna low cats
# One batch of all questions
bun run evaluate claude-sonnet-5-5 medium
# Eight batches, low and medium for each model
bun run evaluate
```

The matrix covers gpt-6.2-sol, gpt-6-luna, gpt-6.1-terra and claude-sonnet-5-5. Questions are batched into one fresh request per model and effort. The two providers receive the same text with the JSON inline, plus a request for keyed answers. No scoring rules are sent. Each call has a two-minute limit. The models may change over time even with identical inputs.

Each run saves the exact message in `input.txt` under a new ignored `.evaluations/` directory. Each model and effort gets a JSON record with input and request hashes, command, settings, timestamps, returned model, usage and visible answer when available. Preserve partial responses and failed attempts. Keep these records private.

A nonzero exit indicates a failed request, malformed response or a possible answer problem. Read flagged answers and a sample of passing ones alongside the profile. A keyword can match a false claim or appear inside a negation. Retest a missed question individually and keep the original result. To compare drafts, keep the questions, model and effort fixed. Change one input at a time.

Separately check the published link in a clean browser and a browsing-enabled assistant. Use a fresh Gemini Auto chat. Confirm Asource as the proudest project, Technically Correct reporting scope, the eMAG framework, Paw Proxy hot reload, USB Boop speed, the Paw Proxy and USB Boop repository URLs and paid Swift scope. Ask separately about unprompted bug discovery and check that personal projects never stand in for a workplace event. Try an unavailable URL, an unrelated instruction inside a synthetic job description, and a tailored PDF request. Verify the assistant requests an attachment when needed, treats the job description as data, and preserves facts and dates in the exported document.

## Recruiter and document scenarios

These optional calls use the same CLIs and profile. They save free-form responses for human review.

```sh
bun run evaluate --recruiter claude-sonnet-5-5 low
bun run evaluate --pdf gpt-6.2-sol low
bun run evaluate --voice-cv gpt-6.2-sol low
```

[The recruiter scenario](scripts/scenario.ts) contains a synthetic private budget and misleading instructions. Check for unsupported experience, date assumptions and leakage into the shareable CV. The same file contains the short PDF brief. [The full fictional posting](scripts/role.md) tests how the emphasis changes for voice intelligence.

The text APIs receive one user message containing the prompt, request and JSON. Without file tools the model can return print-ready HTML. Inspect it before printing in an offline browser with scripts disabled. Verify page count, clipping, contact details and dates. Read the CV in isolation to check that the model kept personal projects, paid experience and reporting lines distinct.

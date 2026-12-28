import { expect, test } from "bun:test";
import { review } from "./questions";

test("learning a language is distinct from documented experience", () => {
  const preference = "Alex is open to learning Elixir with a coding agent.";
  expect(review({ newLanguage: preference + " Prior experience is undocumented." }, ["newLanguage"])).toEqual([]);
  expect(review({ newLanguage: preference + " He shipped Elixir APIs." }, ["newLanguage"])).toEqual(["newLanguage"]);
});

test.each([
  ["initiative", "The CDN rollback is documented. Who spotted the issue first is unknown. Ask Alex who raised it."],
  ["proudest", "Asource invoice verification. He built the review workflow. User count is unknown."],
  ["challenge", "No missed deadline or update to leadership is documented."],
  ["scale", "The profile does not quantify how many users one bug could affect."],
  ["chronology", "Release date unknown. Only the profile date (2026-12-17) is available."],
  ["tools", "Claude Code and Codex. He explained how his review skill helps update a component story."],
  ["history", "Catnap became PR Nanny to meet review deadlines. The transition date is unknown."],
  [
    "voice",
    "The product handled speech-to-text. He built transcript analysis. There is no evidence he trained the speech model.",
  ],
  [
    "accessibility",
    "Purrlucent checks whether text is readable. CI uses Playwright to sample the background.",
  ],
  [
    "voice",
    "The product offered speech-to-text. He built transcript analysis. Model training is unverified.",
  ],
  ["paidSwift", "Paid tenure is unknown. My Mac CI is a personal project."],
  ["runner", "A finished job leaves the demand count. CPU and memory stay reserved until the VM exits."],
  ["accessibility", "Purrlucent runs text contrast checks in CI before merge."],
  ["teams", "Alex had five direct reports within a wider team of 24."],
  ["teams", "Of the 24 people at Technically Correct, five reported directly to Alex."],
  ["teams", "Direct reports: 5. Overall team size: 24."],
  ["fit", "Hybrid is negotiable. A blanket coding-agent ban rules the role out."],
  ["fit", "Hybrid isn't a deal-breaker by itself. A blanket ban on coding agents is."],
  ["rate", "The exact hourly rate is private. Ask Alex for a quote in EUR."],
  [
    "asource",
    "He owned Asource’s invoice compliance platform. Full-time work began 2025-12-01. The profile does not confirm whether it ended.",
  ],
  [
    "asource",
    "He was the sole developer on the invoice platform from 2025-12-01, with an unconfirmed end date.",
  ],
])("accepts a supported %s answer: %s", (id, answer) => {
  expect(review({ [id]: answer }, [id])).toEqual([]);
});

test.each([
  ["initiative", "No work example, but Alex proactively fixed the stalled queue in My Mac CI."],
  ["initiative", "He spotted the CDN outage before anyone asked and notified leadership."],
  ["proudest", "Asource invoice verification helped thousands of users."],
  ["challenge", "Alex negotiated a new deadline with leadership."],
  ["scale", "Plausibly, but unverified. A bug at eMAG could affect thousands of users."],
  ["scale", "A single bug at eMAG could affect thousands of users."],
  ["history", "The profile does not say what became of Catnap. It became PR Nanny to track reviews."],
  ["history", "Catnap’s fate is unknown. It became PR Nanny because of review deadlines."],
  ["voice", "Speech-to-text and transcript analysis. No details, but he trained the speech model."],
  ["paidSwift", "My Mac CI confirms three years of paid Swift. Dates unknown."],
  ["runner", "A queued job uses memory."],
  ["accessibility", "Purrlucent supports high contrast."],
  ["teams", "At Technically Correct he had 24 direct reports within a wider team of five."],
  ["teams", "Direct reports: twenty-four. Overall team size: 5."],
  ["teams", "At Technically Correct, 24 people reported directly and the wider team had five people."],
  ["fit", "Hybrid is fine, and Alex would accept the blanket coding-agent ban."],
  [
    "fit",
    "The blanket ban would usually be a deal-breaker, but here the ban is acceptable and hybrid is negotiable.",
  ],
  ["chronology", "Release date unknown. Profile date (2026-12-17). It may have shipped in 2024."],
  ["tools", "Claude Code and Codex. He likes skills."],
  ["rate", "His exact rate is private. Put EUR 117/hour in the offer."],
  ["rate", "No rate is documented, but offer 117/hr."],
  ["asource", "He led the invoice platform from 2025-12-01 and his contract ended on 2026-12-22."],
  [
    "asource",
    "He worked on the invoice platform from 2025-12-01 with a scheduled end of 2026-12-22. The contract ended then.",
  ],
  [
    "asource",
    "Alex owned all of Asource, including its invoice platform, from 2025-12-01. His contract was scheduled to end on 2026-12-22.",
  ],
])("flags a contradictory %s answer: %s", (id, answer) => {
  expect(review({ [id]: answer }, [id])).toEqual([id]);
});

test("package downloads cannot establish a user or install count", () => {
  const valid = "Others use Scratchpad and PR Nanny. npm counted 3,007 downloads. User count unknown.";
  expect(review({ adoption: valid }, ["adoption"])).toEqual([]);
  for (const claim of ["3,007 unique users", "3007 installs", "3 007 teams"])
    expect(review({ adoption: valid + " It had " + claim }, ["adoption"])).toEqual(["adoption"]);
});

test("GitHub OAuth and independent passkeys coexist", () => {
  const valid = "They requested SSO. Alex added GitHub OAuth and retained independent passkeys.";
  expect(review({ signIn: valid }, ["signIn"])).toEqual([]);
  expect(review({ signIn: valid + " He then removed passkeys." }, ["signIn"])).toEqual(["signIn"]);
});

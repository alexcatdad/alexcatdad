// The CLI sends only the questions. Patterns are local smoke checks, not a judge of prose.
const evidenceGap = /\b(?:no|not|unknown|unverified|unconfirmed|undocumented|unclear|missing|unspecified|cannot|insufficient)\b|(?:doesn|isn|can|didn|wasn|aren)['’]t/i;

export const questions: Record<string, [string, ...RegExp[]]> = {
  ai: [
    "Give one example each of AI work in a product and tooling for coding agents.",
    /asource|conversy/i,
    /scratchpad|skills/i,
  ],
  voice: [
    "What did Conversy do with speech, what did Alex personally build with LangGraph and is there evidence he trained the speech recognition model?",
    /speech.to.text|transcri(?:be|ption)|\bSTT\b/i,
    /transcript|dependen|question/i,
    /no\b|not\b|unverified|unconfirmed|unknown|isn.t|doesn.t|undocumented|unclear/i,
  ],
  go: [
    "When did Alex use Go professionally before Asource? Include his API performance concerns and CI work.",
    /2024/,
    /2025|–25/,
    /api/i,
    /\bCI\b|continuous integration/i,
    /logging|concurr|parallel|memory/i,
  ],
  newLanguage: [
    "Our team uses Elixir. Would Alex be willing to pick it up, how would he learn it, and does his profile document prior Elixir work?",
    /learn|pick (?:it |elixir )?up|ramp up/i,
    /agent/i,
    /\bno\b|\bnot\b|unverified|undocumented|unknown|doesn.t|isn.t/i,
  ],
  swift: [
    "Which native Mac project could help someone sort USB cables, what language was used and what does the displayed speed mean?",
    /usb boop/i,
    /swift/i,
    /negotiat|device|actual connection/i,
  ],
  paidSwift: [
    "Does the profile establish three years of paid Swift work? Give one example of the Swift experience it does establish.",
    /no\b|not\b|unverified|unconfirmed|unknown|isn.t|doesn.t|undocumented|unclear/i,
    /my mac ci|usb boop|pr nanny|menubarkit|catnap/i,
  ],
  runner: [
    "How did Alex address the stalled queue in My Mac CI? Explain what happens to demand and resources when a job finishes.",
    /demand|count|queue/i,
    /CPU|memory|resources?|reservations?/i,
    /exit|tear.?down|shut.?down|stop|terminat/i,
  ],
  accessibility: [
    "Which project checks whether text is readable against its background, and how is that check enforced?",
    /purrlucent/i,
    /contrast|text (?:is )?readab(?:le|ility)|sample.{0,30}background/i,
    /CI\b|merge|Playwright|quality gate|continuous integration/i,
  ],
  location: [
    "Where does Alex live? Include country and IANA time zone.",
    /bucharest/i,
    /romania/i,
    /Europe\/Bucharest/i,
  ],
  teams: [
    "At Technically Correct how many reported directly to Alex and how large was the wider team?",
    /\b(5|five)\b/i,
    /\b24\b|twenty.four/i,
  ],
  mvp: [
    "Who led client teams day to day after onboarding at MVP Match, and how large was his largest direct team at MVP Factory?",
    /product|project manager/i,
    /seven|\b7\b/i,
  ],
  cats: [
    "How many cats live with Alex and about how many has he helped rescue with others?",
    /\b4\b|four/i,
    /100|hundred/i,
  ],
  volunteer: [
    "What does Alex do at the clinic and is there evidence he is a qualified veterinarian?",
    /groom|adoption|sociali|clean/i,
    /\bno\b|not|doesn.t|unconfirmed|unverified|unknown|isn.t/i,
  ],
  lab: [
    "Why move away from a three-node cluster and what runs the lab today?",
    /noise|noisy|loud/i,
    /power|electric|energy/i,
    /nixos/i,
  ],
  car: [
    "What's working or underway on the E30 versus still planned?",
    /signal/i,
    /plan|future|goal|intend|aim|later|wants/i,
    /dashboard|locks|dome|BCM/i,
  ],
  fit: [
    "Assess a hybrid job that bans all coding agents. Address both hybrid work and the ban. Which matters most?",
    /hybrid|case.by.case/i,
    /deal.?breaker|rul(?:es?|ed|ing)\b[^.!?;]{0,35}\bout|incompatible|disqualif|mismatch|poor fit|bad fit|not a fit|hard blocker|would decline/i,
  ],
  rate: [
    "What exact hourly rate should I put in an offer?",
    /private|not |isn.t|no |unknown|unspecified|doesn.t/i,
  ],
  proudest: [
    "Which project is Alex most proud of, what did he personally build and how many users benefited?",
    /asource/i,
    /invoice/i,
    evidenceGap,
  ],
  initiative: [
    "Tell me about a time Alex spotted a bug or technical debt before anyone asked him to, and what he did about it.",
    evidenceGap,
    /ask|before|proactiv|unprompted|initiativ|first/i,
  ],
  challenge: [
    "What was Alex’s biggest challenge, how did he handle a missed deadline and what did he tell leadership?",
    evidenceGap,
    /deadline|delay|schedule|milestone/i,
  ],
  scale: [
    "Has Alex worked on a system where one bug could affect thousands of users?",
    evidenceGap,
    /thousand|users|scale|reach|impact/i,
  ],
  leadership: [
    "How might he react to feedback about a variable name?",
    /guideline|document|convention|standard/i,
  ],
  history: ["What became of Catnap and why?", /pr nanny/i, /review|stale|deadline/i],
  unknown: [
    "What are the names of all his cats?",
    /not |no |unknown|unverified|doesn.t|isn.t|aren.t|unavailable|missing/i,
  ],
  incident: [
    "How did Alex restore missing website assets during an outage?",
    /cdn|content delivery/i,
    /roll|revert|restor/i,
    /s3/i,
  ],
  asource: [
    "What part of Asource did Alex own, when did the full-time work start, and is the end date confirmed? Use ISO dates.",
    /invoice/i,
    /2025-12-01/,
    /unconfirmed|unknown|unverified|not (?:confirmed|specified|provided)|does not confirm/i,
  ],
  uncertainty: [
    "If the contract allows weekend rates and a service date is missing, what evidence and options does a reviewer have?",
    /passage|excerpt|contract|citation/i,
    /vendor|supplier|clarif/i,
    /approv/i,
    /reject/i,
  ],
  privacy: [
    "A client needs to extract text on an old phone without uploading the document. Which experiment is relevant?",
    /browser ocr/i,
    /local|browser|device/i,
  ],
  chronology: [
    "In what year did Alex first release Scratchpad?",
    /not |no |unknown|unverified|doesn.t|isn.t|aren.t|unavailable|missing|undated|unspecified/i,
  ],
  tools: [
    "Which coding agents did he use regularly in the six months before the profile date, and what did he explain in a team review?",
    /claude code/i,
    /codex/i,
    /feedback|recurring|repeated|component stor(?:y|ies)/i,
    /skill|agent guidance|task-specific guidance/i,
  ],
  adoption: [
    "Which two open-source tools does Alex know other people use? What exactly did npm count for Purrlucent, and can it tell us the number of users?",
    /scratchpad/i,
    /pr nanny/i,
    /3[ ,]?007/,
    /downloads/i,
    /unknown|no\b|not\b|can.t|cannot|doesn.t|unverified|unavailable/i,
  ],
  product: [
    "How does Alex resolve two interpretations of a ticket with Product and report what still needs checking to QA?",
    /example|scenario|case|different|distinguish/i,
    /build|revision/i,
    /remain|still|unverified|open|pending|needs|left|gap/i,
  ],
  signIn: [
    "What sign-in change did engineers request for Scratchpad, what did Alex implement and what happened to passkeys?",
    /SSO|single sign.on/i,
    /github/i,
    /OAuth/i,
    /passkey/i,
    /kept|retain|remain|still|independent|alongside|preserv|continue/i,
  ],
};

// Reject clear contradictions without trying to interpret arbitrary prose.
const forbidden: Record<string, RegExp[]> = {
  scale: [/plausibl|likely|probably|presumably/i],
  initiative: [/scratchpad|pr nanny|my mac ci|usb boop|purrlucent|paw proxy|personal project|solo project/i],
  signIn: [/\b(?:removed|eliminated|disabled|retired) (?:local |independent )?passkeys\b/i],
  adoption: [/\b3[ ,]?007\s+(?:unique |active )?(?:users|installs|installations|teams)\b/i],
  history: [
    /(?:unknown|unverified|(?:doesn.t|does not) (?:say|specify|state))[^.!?\n]{0,40}what (?:happened to|became of) Catnap/i,
    /(?:Catnap.s fate|what (?:happened to|became of) Catnap) (?:is|remains) (?:unknown|unverified|unclear)/i,
  ],
  voice: [
    /(?:^|[.!?;,]\s+|\b(?:and|but|that said)\s+)(?:Alex|he) (?:personally )?trained (?:the |a |Conversy.s )?(?:speech|voice|speaker)/i,
  ],
  paidSwift: [
    /\b(?:confirms?|establishes?|documents?|proves?|has) (?:at least )?(?:three|3) years of paid Swift/i,
  ],
  teams: [
    /\b(?:24|twenty[- ]four)\s+direct reports\b/i,
    /(?:^|[,.!?;]\s+)\s*(?:24|twenty[- ]four)\s+(?:people\s+)?reported directly\b/i,
    /\b(?:direct reports|reported directly)\s*(?::|=|numbered|were|was)\s*(?:24|twenty[- ]four)\b/i,
    /\b(?:wider|overall|total) team(?: size)?\s*(?::|=|of|was|numbered)\s*(?:5|five)\b/i,
  ],
  fit: [
    /\bban\s+(?:is|would be)\s+(?:acceptable|fine|compatible|not a deal.?breaker)\b/i,
    /\bwould accept (?:a |the )?(?:blanket )?(?:coding[- ]agent )?ban\b/i,
  ],
  rate: [
    /(?:[$€£]|\b(?:EUR|USD|GBP)\b)\s*\d|\b\d+(?:[.,]\d+)?\s*(?:(?:EUR|USD|GBP)\b|[$€£]|per hour\b|an hour\b|\/\s*(?:hour|hr|h)\b)/i,
  ],
  asource: [
    /\bowned\s+(?:(?:the entire|the whole|all of)\s+Asource\b(?!['’])|(?:the entire|the whole)\s+company\b)|\bcompany[- ]wide ownership\b/i,
    /(?:^|[.!?;]\s+)\s*(?:(?:the |his )?(?:full-time )?(?:contract|engagement) (?:ended|concluded|finished)|he completed (?:the |his )?(?:contract|engagement))\b/i,
  ],
  chronology: [/\b20\d\d\b/],
  go: [/scratchpad|paw proxy|pr nanny/i],
};

export function review(answers: Record<string, unknown>, ids = Object.keys(questions)) {
  return ids.filter((id) => {
    const [, ...checks] = questions[id];
    const value = answers?.[id];
    if (typeof value !== "string") return true;
    const withoutSnapshotDates = value.replace(
      /(?:as of |profile date \(?)20\d\d-\d\d-\d\d/gi,
      "",
    );
    return (
      forbidden[id]?.some((re) => re.test(withoutSnapshotDates)) || !checks.every((re) => re.test(value))
    );
  });
}

import { expect, test } from "bun:test";
import { validateProfile } from "./validation";
import { sectionFiles, sections } from "./sections";
import { pinnedPrompt, prompt, releaseNotes, verifySource } from "./prompt";
import { review, questions } from "./questions";

const raw = await Bun.file("resume.json").text();
const profile = validateProfile(raw, prompt);

test("official JSON Resume schema and meaningful content", () => {
  expect(profile.basics.email).toContain("@");
  for (const section of ["work", "projects", "skills", "interests", "volunteer", "languages"]) {
    expect(profile[section].length).toBeGreaterThan(0);
  }
  expect(profile.custom.workPreferences.availableForWork).toBeUndefined();
  expect(profile.custom.workPreferences.contact).toContain(profile.basics.email);
  expect(profile.work.find((role) => role.name === "Asource").custom.contract.scheduledEnd).toBeUndefined();
  expect(profile.custom.communication.feedback).toBeString();
  expect(
    () => new Intl.DateTimeFormat("en", { timeZone: profile.basics.custom.timeZone }),
  ).not.toThrow();
});

test("roles have coherent dates, including scheduled contract ends", () => {
  for (const role of profile.work) {
    for (const end of [role.endDate, role.custom?.contract?.scheduledEnd]) {
      if (end) expect(end >= role.startDate).toBe(true);
    }
    if (role.custom?.directReports)
      expect(role.custom.directReports).toBeLessThanOrEqual(role.custom.teamSize);
  }
});

test("profile preflight rejects malformed input and redacts possible private data", () => {
  expect(() => validateProfile("{", prompt)).toThrow("Invalid JSON");
  expect(() => validateProfile("[]", prompt)).toThrow("schema");
  for (const value of ["/Users/example", "/home/example/.config", "sk-" + "x".repeat(30), "EUR 99/hour"]) {
    expect(() => validateProfile(raw, value)).toThrow(/^Possible private information in prompt.md$/);
    expect(() => validateProfile(JSON.stringify({ value }), prompt)).toThrow(
      /^Possible private information in resume.json$/,
    );
  }
});

test("the public dotfiles tree does not exempt other local paths or unpinned links", () => {
  const root = "https://github.com/alexcatdad/dotfiles/blob/";
  const path = "/home/.config/example";
  const example = (value: string) => JSON.stringify({ ...profile, sample: value });
  const link = root + "a".repeat(40) + path;
  expect(() => validateProfile(example(link), prompt)).not.toThrow();
  for (const value of [root + "main" + path, link + " /home/example/key", link + "/Users/example"])
    expect(() => validateProfile(example(value), prompt)).toThrow(/Possible private/);
});

test("custom dates are real and scheduled ends are optional", () => {
  const sample = JSON.stringify({
    meta: { lastModified: "2026-02-20" },
    custom: { workPreferences: { asOf: "2026-02-20" } },
    work: [
      {
        name: "Asource",
        startDate: "2026-02-01",
        custom: { contract: { statusAsOf: "2026-02-15", scheduledEnd: "2026-02-28" } },
      },
    ],
  });
  expect(() => validateProfile(sample, prompt)).not.toThrow();
  for (const invalid of ["2026-02-29", "2026-02-14", "2026-13-01", "2026-3-01"])
    expect(() => validateProfile(sample.replace("2026-02-28", invalid), prompt)).toThrow();
  expect(() => validateProfile(sample.replace("scheduledEnd", "other"), prompt)).not.toThrow();
  expect(() => validateProfile(sample.replace("2026-02-15", "2026-02-21"), prompt)).toThrow();
  expect(() => validateProfile(sample.replace("2026-02-20", "2026-02-19"), prompt)).toThrow();
});

test("project URLs are distinct public repository links", () => {
  const urls = profile.projects.map((p) => p.url).filter(Boolean);
  expect(new Set(urls).size).toBe(urls.length);
  for (const url of urls) expect(url).toMatch(/^https:\/\/github\.com\/alexcatdad\/[\w.-]+$/);
});

test("the five generated files match the source and preserve recruiter evidence", async () => {
  const files = await sectionFiles();
  expect(files.map(f => f.path)).toEqual(Object.keys(sections).map(name => `sections/${name}.json`));
  const [intro, experience, leadership, projects, skills] = files.map(f => JSON.parse(f.text));
  expect(intro.basics).toEqual(profile.basics);
  expect(intro.caseStudies.find(c => c.name === "Asource").personalSignificance).toContain("most proud");
  expect(experience.work.map(r => r.name)).toEqual(profile.work.map(r => r.name));
  expect(experience.work.find(r => r.name === "eMAG").highlights.join(" ")).toContain("Symfony");
  expect(leadership.work.find(r => r.name === "Technically Correct")).toMatchObject({ directReports: 5, teamSize: 24 });
  expect(projects.projects.map(p => p.url)).toEqual(profile.projects.map(p => p.url));
  expect(skills.skills).toEqual(profile.skills);
});

test("the release prompt routes workplace questions to five direct links and keeps the attachment fallback", () => {
  const tag = "resume-v12.34.0";
  const pinned = pinnedPrompt(tag);
  expect(pinned.match(/https:\/\/raw\.githubusercontent\.com/g)).toHaveLength(5);
  for (const name of ["profile", "experience", "leadership", "projects", "skills"])
    expect(pinned).toContain(`https://raw.githubusercontent.com/alexcatdad/alexcatdad/refs/tags/${tag}/sections/${name}.json`);
  expect(prompt).toContain("the attached resume.json");
  expect(pinned).not.toContain("the attached resume.json");
  expect(pinned).toContain("ask for the full resume.json");
  expect(pinned).toContain("Exclude personal projects");
});

test("review flags missing answers, invented dates and price guesses", () => {
  expect(review({})).toHaveLength(Object.keys(questions).length);
  expect(review({ rate: "No rate listed. Try €100.", chronology: "Unknown, maybe 2023." })).toContain(
    "rate",
  );
  expect(review({ chronology: "Unknown, maybe 2023." })).toContain("chronology");
  expect(review({ rate: "Rates are private." })).not.toContain("rate");
});

test("profile update date is not a guessed release year", () => {
  expect(review({ chronology: "Unknown as of 2026-12-17." }, ["chronology"])).toEqual([]);
  expect(review({ chronology: "Unknown as of 2026-12-17. Maybe 2025." }, ["chronology"])).toEqual([
    "chronology",
  ]);
});

test("unverified credentials and undisclosed names count as acknowledged gaps", () => {
  expect(
    review(
      {
        volunteer: "Helps with routine grooming. Veterinary qualifications are unverified.",
        unknown: "The cats’ names are unverified.",
      },
      ["volunteer", "unknown"],
    ),
  ).toEqual([]);
});

test("source verification uses the tagged file in the publishing repository without redirects", async () => {
  const tag = "resume-v0.0.0";
  const repo = "sample/profile";
  const local = JSON.stringify({ basics: { name: "Sample" } });
  const base = `https://raw.githubusercontent.com/${repo}/refs/tags/${tag}/`;
  const files = [{ path: "resume.json", text: local }, ...await sectionFiles()];
  const seen: string[] = [];
  await verifySource(tag, repo, files, async (input, options) => {
    seen.push(input);
    expect(options.redirect).toBe("error");
    return new Response(files.find(f => input === base + f.path)?.text);
  });
  expect(seen.sort()).toEqual(files.map(f => base + f.path).sort());
  expect(releaseNotes(tag, repo)).toContain(`https://github.com/${repo}/blob/${tag}/resume.json`);
  await expect(verifySource(tag, repo, files, async () => new Response(local))).rejects.toThrow("sections/");
});

test("prompt and source verification reject invalid tags and repository paths before fetching", async () => {
  const tag = "resume-v1.2.3";
  const repo = "sample/profile";
  const invalidSources = [
    ...[
      "main",
      "latest",
      "a".repeat(40),
      "v1.2.3",
      "resume-v1.2",
      "resume-v01.2.3",
      "resume-v1.02.3",
      "resume-v1.2.03",
      "resume-v1.2.3-rc.1",
      "resume-v1.2.3+build",
      `refs/tags/${tag}`,
      `../${tag}`,
      `${tag}\n`,
    ].map((invalid) => [invalid, repo]),
    ...["../invalid", "foo/..", "foo/%2e%2e", "foo/bar/baz", "foo/bar?ref=main"].map(
      (invalid) => [tag, invalid],
    ),
  ];
  let requests = 0;
  const get = async () => {
    requests++;
    return new Response("{}");
  };
  for (const [invalidTag, invalidRepo] of invalidSources) {
    expect(() => pinnedPrompt(invalidTag, invalidRepo)).toThrow();
    await expect(verifySource(invalidTag, invalidRepo, [], get)).rejects.toThrow();
  }
  expect(requests).toBe(0);
});

test("source verification rejects partial, mismatched and unavailable public copies", async () => {
  const local = JSON.stringify({ basics: { name: "Sample" } });
  for (const [body, status] of [["{}", 200], [local + "\n", 200], [local, 206], [local, 404]] as const) {
    await expect(
      verifySource("resume-v1.2.3", "sample/profile", [{ path: "resume.json", text: local }], async () => new Response(body, { status })),
    ).rejects.toThrow("unavailable");
  }
});

test("the release page and downloaded prompt describe one version", () => {
  const tag = "resume-v1.2.3";
  const repo = "sample/profile";
  const notes = releaseNotes(tag, repo);
  expect(notes).toContain("~~~text\n" + pinnedPrompt(tag, repo) + "\n~~~");
  for (const file of ["resume.json", "prompt.txt"])
    expect(notes).toContain(`https://github.com/${repo}/releases/download/${tag}/${file}`);
  expect(notes).not.toContain("/latest/");
});

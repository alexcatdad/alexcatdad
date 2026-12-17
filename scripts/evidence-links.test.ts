import { expect, test } from "bun:test";

type Project = {
  name: string;
  url?: unknown;
  custom?: { evidence?: unknown; readme?: unknown };
};

function isProjectPin(repository: unknown, link: unknown) {
  if (
    typeof repository !== "string" ||
    !/^https:\/\/github\.com\/[a-zA-Z0-9-]+\/[\w.-]+$/.test(repository) ||
    typeof link !== "string"
  )
    return false;

  const prefix = repository + "/blob/";
  const pinnedPath = /^[0-9a-fA-F]{40}\/[^/#?\s\\]+(?:\/[^/#?\s\\]+)*(?:#L[1-9]\d*(?:-L[1-9]\d*)?)?$/;
  return (
    link.startsWith(prefix) &&
    URL.parse(link)?.href === link &&
    pinnedPath.test(link.slice(prefix.length))
  );
}

function projectEvidenceValid({ url, custom }: Project) {
  const { evidence = [], readme } = custom ?? {};
  return (
    Array.isArray(evidence) &&
    evidence.every((link) => isProjectPin(url, link)) &&
    (readme === undefined || isProjectPin(url, readme))
  );
}

test("profile project evidence is pinned in the project's own GitHub repository", async () => {
  const { projects }: { projects: Project[] } = await Bun.file("resume.json").json();
  for (const [index, project] of projects.entries())
    expect(projectEvidenceValid(project), "Evidence links for project " + (index + 1)).toBe(true);
});

test("the public project index points to inspectable repositories and evidence", async () => {
  const { projects }: { projects: Project[] } = await Bun.file("resume.json").json();
  for (const project of projects) {
    // The retired dotfiles manager has no public repository. Paw Proxy is distinct.
    if (project.name === "Paw") continue;
    expect(project.url, project.name).toBeString();
    expect(Array.isArray(project.custom?.evidence) && project.custom.evidence.length > 0, project.name)
      .toBe(true);
  }
});

const project = { name: "Sample", url: "https://github.com/example/sample" };
const sha = "a".repeat(40);
const blob = project.url + "/blob/";

test("evidence can point to pinned repository files with optional line anchors", () => {
  expect(
    projectEvidenceValid({
      ...project,
      custom: {
        readme: blob + sha + "/README.md",
        evidence: [blob + sha + "/src/index.ts#L3-L9", blob + sha + "/test/docs.md#L1"],
      },
    }),
  ).toBe(true);
  expect(projectEvidenceValid({ name: "Project with no evidence links" })).toBe(true);
});

test.each([
  ["wrong repository", "https://github.com/example/other/blob/" + sha + "/README.md"],
  ["lookalike repository", project.url + "-other/blob/" + sha + "/README.md"],
  ["non-HTTPS URL", blob.replace("https:", "http:") + sha + "/README.md"],
  ["unpinned branch", blob + "main/README.md"],
  ["abbreviated SHA", blob + sha.slice(0, 7) + "/README.md"],
  ["missing file path", blob + sha + "/"],
  ["path normalization", blob + sha + "/src/../../README.md"],
  ["invalid anchor", blob + sha + "/README.md#overview"],
])("rejects a project pin with %s", (_reason, link) => {
  expect(projectEvidenceValid({ ...project, custom: { evidence: [link] } })).toBe(false);
  expect(projectEvidenceValid({ ...project, custom: { readme: link } })).toBe(false);
});

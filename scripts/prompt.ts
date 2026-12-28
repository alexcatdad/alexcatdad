import { execFileSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { basename } from "node:path";
import { sections, sectionFiles } from "./sections";

export const prompt = (await Bun.file("prompt.md").text()).trim();

function links(tag: string, repository: string) {
  if (!/^resume-v(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(tag))
    throw Error("Expected a release tag such as resume-v1.0.0");
  if (!/^[\w-]+\/[\w-][\w.-]*$/.test(repository)) throw Error("Expected GitHub owner/repository");
  return {
    raw: `https://raw.githubusercontent.com/${repository}/refs/tags/${tag}`,
    inspect: `https://github.com/${repository}/blob/${tag}/resume.json`,
  };
}

export function pinnedPrompt(tag: string, repository = "alexcatdad/alexcatdad") {
  const { raw } = links(tag, repository);
  const marker = "Read the attached resume.json in full, including its custom fields. If you can’t, ask me for the file before answering.";
  if (prompt.split(marker).length !== 2) throw Error("Expected exactly one attachment reference");
  const sources = Object.entries(sections).map(([name, description]) =>
    description + "\n" + raw + "/sections/" + name + ".json"
  );
  return prompt.replace(marker,
    "Open the relevant JSON links below. Use Experience and Leadership for workplace stories. " +
    "If a required section is unavailable or incomplete, ask for the full resume.json from this release before answering."
  ) + "\n\n" + sources.join("\n\n");
}

export async function verifySource(
  tag: string,
  repository: string,
  files: { path: string; text: string }[],
  get: (url: string, options: RequestInit) => Promise<Response> = fetch,
) {
  const { raw } = links(tag, repository);
  await Promise.all(files.map(async ({ path, text }) => {
    const response = await get(raw + "/" + path, { redirect: "error", signal: AbortSignal.timeout(15000) });
    if (response.status !== 200 || !Buffer.from(await response.arrayBuffer()).equals(Buffer.from(text)))
      throw Error(path + " is unavailable or differs from this checkout.");
  }));
}

export function releaseNotes(tag: string, repository: string) {
  const { inspect } = links(tag, repository);
  return `## Ask about Alex Alexandrescu

Copy the block below into a fresh conversation with your assistant. Add your own question or a job description. You can ask for a project walkthrough, a comparison with a role or a tailored PDF.

[Inspect the profile](${inspect}) · [Download the JSON](https://github.com/${repository}/releases/download/${tag}/resume.json) · [Download the prompt](https://github.com/${repository}/releases/download/${tag}/prompt.txt)

The prompt links to five sections. If your assistant cannot read one, attach the full JSON above. This prompt always points to ${tag}. Contact Alex directly to discuss a role.

~~~text
${pinnedPrompt(tag, repository)}
~~~
`;
}

if (import.meta.main) {
  const [tag, mode, ...extra] = Bun.argv.slice(2);
  if (!tag || extra.length || (mode !== undefined && mode !== "--prepare"))
    throw Error("Usage: bun scripts/prompt.ts resume-v1.0.0 [--prepare]");
  const repository = process.env.GITHUB_REPOSITORY ?? "alexcatdad/alexcatdad";
  const text = pinnedPrompt(tag, repository);
  if (!mode) {
    console.log(text);
  } else {
    // Only package the files in the exact tag being published.
    const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).trim();
    const ref = "refs/tags/" + tag;
    if (git("rev-parse", ref + "^{commit}") !== git("rev-parse", "HEAD"))
      throw Error("Check out the release tag before preparing files.");
    const files = [{ path: "resume.json", text: await Bun.file("resume.json").text() }, ...(await sectionFiles())];
    for (const file of ["prompt.md", "scripts/prompt.ts", "scripts/sections.ts", "scripts/validation.ts", ...files.map(f => f.path)]) {
      if (git("hash-object", file) !== git("rev-parse", ref + ":" + file))
        throw Error(`${file} differs from the release tag.`);
    }
    await verifySource(tag, repository, files);
    const dir = "output/release/" + tag;
    await mkdir(dir, { recursive: true });
    const notes = releaseNotes(tag, repository);
    for (const { path, text } of files) await Bun.write(dir + "/" + basename(path), text);
    await Bun.write(dir + "/prompt.txt", text + "\n");
    await Bun.write(dir + "/release.md", notes);
    process.stdout.write(notes);
  }
}

import { execFileSync } from "node:child_process";
import { mkdir } from "node:fs/promises";

export const prompt = (await Bun.file("prompt.md").text()).trim();

function links(tag: string, repository: string) {
  if (!/^resume-v(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(tag))
    throw Error("Expected a release tag such as resume-v1.0.0");
  if (!/^[\w-]+\/[\w-][\w.-]*$/.test(repository)) throw Error("Expected GitHub owner/repository");
  return {
    raw: `https://raw.githubusercontent.com/${repository}/refs/tags/${tag}/resume.json`,
    inspect: `https://github.com/${repository}/blob/${tag}/resume.json`,
  };
}

export function pinnedPrompt(tag: string, repository = "alexcatdad/alexcatdad") {
  const { raw, inspect } = links(tag, repository);
  const marker = "the attached resume.json";
  if (prompt.split(marker).length !== 2) throw Error("Expected exactly one attachment reference");
  return prompt.replace(marker, `the JSON at ${raw}`) + "\n\nYou can inspect the same file at " + inspect;
}

export async function verifySource(
  tag: string,
  repository: string,
  local: string,
  get: (url: string, options: RequestInit) => Promise<Response> = fetch,
) {
  const { raw } = links(tag, repository);
  const response = await get(raw, { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (response.status !== 200 || !Buffer.from(await response.arrayBuffer()).equals(Buffer.from(local)))
    throw Error("The public tagged résumé is unavailable or differs from this checkout.");
}

export function releaseNotes(tag: string, repository: string) {
  const { inspect } = links(tag, repository);
  return `## Ask about Alex Alexandrescu

Copy the block below into a fresh conversation with your assistant. Add your own question or a job description. You can ask for a project walkthrough, a comparison with a role or a tailored PDF.

[Inspect the profile](${inspect}) · [Download the JSON](https://github.com/${repository}/releases/download/${tag}/resume.json) · [Download the prompt](https://github.com/${repository}/releases/download/${tag}/prompt.txt)

If your assistant cannot open GitHub, attach the downloaded JSON. This prompt always points to ${tag}. Check the date in the profile before relying on availability.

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
    for (const file of ["resume.json", "prompt.md", "scripts/prompt.ts"]) {
      if (git("hash-object", file) !== git("rev-parse", ref + ":" + file))
        throw Error(`${file} differs from the release tag.`);
    }
    const json = await Bun.file("resume.json").text();
    await verifySource(tag, repository, json);
    const dir = "output/release/" + tag;
    await mkdir(dir, { recursive: true });
    const notes = releaseNotes(tag, repository);
    await Bun.write(dir + "/resume.json", json);
    await Bun.write(dir + "/prompt.txt", text + "\n");
    await Bun.write(dir + "/release.md", notes);
    process.stdout.write(notes);
  }
}

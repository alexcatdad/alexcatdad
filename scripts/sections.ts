import { validateProfile } from "./validation";

export const sections = {
  profile: "Profile — introduction, proudest project, contact and work preferences",
  experience: "Experience — employment, responsibilities, dates and outcomes",
  leadership: "Leadership — team sizes, decision ownership, communication and team events",
  projects: "Projects — personal tools, features and repository URLs",
  skills: "Skills — technologies, paid experience and engineering practice",
};

export function generateSections(source: ReturnType<typeof validateProfile>) {
  const { basics, work, projects, skills, languages, education, certificates, interests, volunteer, meta, custom } = source;
  const { workPreferences, careerScope, managementScope, communication, agentPractice,
    engineeringPractice, projectContext, openSource } = custom;
  const { codeReview, team, ...practice } = agentPractice;
  const documents = {
    profile: {
      basics, languages, workPreferences, careerScope,
      caseStudies: work.filter(r => r.custom?.caseStudy).map(r => ({ name: r.name, ...r.custom.caseStudy })),
      interests, volunteer, meta,
    },
    experience: {
      work: work.map(role => {
        const { caseStudy, keywords, ...details } = role.custom ?? {};
        return { ...role, custom: details };
      }),
    },
    leadership: {
      managementScope, communication, codeReview, team,
      work: work.filter(r => r.custom?.teamSize || r.custom?.directReports || r.custom?.maxDirectReports || r.custom?.roles?.includes("manager"))
        .map(({ name, position, summary, highlights, custom }) => {
          const { teamSize, directReports, maxDirectReports, scope } = custom;
          return { name, position, summary, highlights, teamSize, directReports, maxDirectReports, scope };
        }),
    },
    projects: {
      projectContext, openSource,
      projects: projects.map(({ name, url, description, highlights, custom }) => {
        // The full attachment retains all commit-pinned evidence for deeper research.
        const { evidence, ...details } = custom ?? {};
        return { name, url, description, highlights, custom: Object.keys(details).length ? details : undefined };
      }),
    },
    skills: {
      skills, education, certificates, engineeringPractice, agentPractice: practice,
      employment: work.map(r => ({ name: r.name, position: r.position, keywords: r.custom?.keywords })),
      personalProjects: projects.map(p => ({ name: p.name, keywords: p.keywords })),
    },
  };
  return Object.entries(documents).map(([name, data]) => ({
    path: `sections/${name}.json`,
    text: JSON.stringify(data) + "\n",
  }));
}

export async function sectionFiles(mode: "check" | "write" = "check") {
  const raw = await Bun.file("resume.json").text();
  const files = generateSections(validateProfile(raw, await Bun.file("prompt.md").text()));
  for (const { path, text } of files) {
    if (mode === "write") await Bun.write(path, text);
    else if (!(await Bun.file(path).exists()) || await Bun.file(path).text() !== text)
      throw Error(path + " is missing or stale. Run bun run generate.");
  }
  return files;
}

if (import.meta.main) {
  const args = Bun.argv.slice(2);
  if (args.length && args.join(" ") !== "--check") throw Error("Usage: bun run generate [--check]");
  await sectionFiles(args.length ? "check" : "write");
}

import { validate } from "@jsonresume/schema";
import { questions } from "./questions";

export const models = ["gpt-6.2-sol", "gpt-6-luna", "gpt-6.1-terra", "claude-sonnet-5-5"];
export const efforts = ["low", "medium"] as const;

export function selection(args: string[]) {
  const [first] = args;
  const mode =
    first === "--recruiter" || first === "--pdf" || first === "--voice-cv" ? first : undefined;
  const selected = mode ? args.slice(1) : args;
  const [model, effort, id] = selected;
  if ((mode === "--pdf" || mode === "--voice-cv") && selected.length !== 2)
    throw Error(`${mode} requires one model and effort`);
  if (
    selected.length > (mode ? 2 : 3) ||
    (model !== undefined && !models.includes(model)) ||
    (effort !== undefined && !efforts.some((x) => x === effort)) ||
    (id !== undefined && !Object.hasOwn(questions, id))
  ) {
    throw Error("Expected [--recruiter|--pdf|--voice-cv] [model [low|medium [questionId]]]");
  }
  return { mode, selected };
}

function checkDate(value: unknown, field: string) {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    !Number.isFinite(Date.parse(value)) ||
    new Date(value).toISOString().slice(0, 10) !== value
  )
    throw Error(`Invalid calendar date in ${field}`);
}

// Keep matched text out of CI and CLI errors. Check the two public files before adding any scenarios.
const sensitive =
  /\/(?:Users|home|private\/tmp)\/|gh[pousr]_[\w]{20,}|github_pat_[\w]{20,}|sk-[\w-]{25,}|BEGIN .*PRIVATE KEY|\b(?:USD|EUR|GBP)\s*\d|[€$£]\s*\d|\d+\s*(?:USD|EUR|GBP)\b/i;

export function validateProfile(raw: string, prompt: string) {
  if (sensitive.test(prompt)) throw Error("Possible private information in prompt.md");
  // The public dotfiles tree mirrors a home directory. Only exempt its pinned URL prefix.
  const pinnedConfig = /https:\/\/github\.com\/alexcatdad\/dotfiles\/blob\/[0-9a-f]{40}\/home\/\.config\//g;
  const checkProfile = (text: string) => {
    if (sensitive.test(text.replace(pinnedConfig, "/")))
      throw Error("Possible private information in resume.json");
  };
  checkProfile(raw);
  let profile;
  try {
    profile = JSON.parse(raw);
  } catch {
    throw Error("Invalid JSON in resume.json");
  }
  checkProfile(JSON.stringify(profile));
  validate(profile, (_errors, valid) => {
    if (!valid) throw Error("resume.json failed JSON Resume schema validation");
  });
  const modified = profile.meta?.lastModified;
  const asOf = profile.custom?.workPreferences?.asOf;
  checkDate(modified, "meta.lastModified");
  checkDate(asOf, "workPreferences.asOf");
  if (asOf > modified) throw Error("Availability postdates the profile");
  for (const role of profile.work ?? []) {
    const contract = role.custom?.contract;
    if (role.name === "Asource" && !role.endDate && !contract)
      throw Error("Missing Asource contract snapshot");
    if (!contract) continue;
    checkDate(contract.statusAsOf, "contract.statusAsOf");
    if (!role.startDate || contract.statusAsOf < role.startDate || contract.statusAsOf > modified)
      throw Error("Contract status falls outside the profile timeline");
    if (!role.endDate || contract.scheduledEnd !== undefined) {
      checkDate(contract.scheduledEnd, "contract.scheduledEnd");
      if (
        contract.scheduledEnd < role.startDate ||
        (!role.endDate && contract.scheduledEnd < contract.statusAsOf)
      )
        throw Error("Scheduled contract end precedes the engagement or active status");
    }
  }
  return profile;
}

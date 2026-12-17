import { questions, review } from "./questions";
import { efforts, models, selection, validateProfile } from "./validation";
import { prompt } from "./prompt";
import { scenario, pdfRequest } from "./scenario";
import { requestFor, send } from "./provider";
import { mkdir, mkdtemp, rename } from "node:fs/promises";
import { createHash } from "node:crypto";

const { mode, selected } = selection(Bun.argv.slice(2));
const profile = await Bun.file("resume.json").text();
validateProfile(profile, prompt);
const task =
  mode === "--voice-cv"
    ? await Bun.file("scripts/role.md").text()
    : mode === "--pdf"
      ? pdfRequest
      : mode === "--recruiter"
        ? scenario
        : undefined;
const ids = selected[2] ? [selected[2]] : Object.keys(questions);
const queries = ids.map((id) => id + ": " + questions[id][0]).join("\n");
const input = task
  ? `${prompt}\n\n${task}\n\nAttached resume.json:\n${profile}`
  : `${prompt}

Answer all questions below. Use a single JSON object keyed by the question IDs. Each value must be one short English answer string. No Markdown.
${queries}

Attached resume.json:
${profile}`;
const sha256 = createHash("sha256").update(input).digest("hex");
await mkdir(".evaluations", { recursive: true, mode: 0o700 });
const dir = await mkdtemp(".evaluations/" + new Date().toISOString().replaceAll(":", "-") + "-");
console.log(dir);
await Bun.write(dir + "/input.txt", input);
await Promise.all(
  models
    .filter((m) => !selected[0] || selected[0] === m)
    .map(async (model) => {
      for (const effort of efforts) {
        if (selected[1] && effort !== selected[1]) continue;
        const request = requestFor(model, effort, input, task || ids.length > 1 ? 6900 : undefined);
        const parameters = Object.fromEntries(
          Object.entries(request.body).filter(([key]) => key !== "input" && key !== "messages"),
        );
        const run = {
          model,
          effort,
          sha256,
          ids: mode ? [mode.slice(2)] : ids,
          parameters,
          command: request.command,
          bodyHash: createHash("sha256").update(JSON.stringify(request.body)).digest("hex"),
          provider: request.provider,
          started: new Date().toISOString(),
        };
        const path = dir + "/" + model + "-" + effort + ".json";
        const save = async (fields: object) => {
          await Bun.write(path + ".part", JSON.stringify({ ...run, ...fields }, null, 2) + "\n");
          await rename(path + ".part", path);
        };
        await save({ status: "started" });
        let response = {};
        try {
          const result = await send(request);
          const { model: returnedModel, ...rest } = result;
          response = { returnedModel, ...rest, finished: new Date().toISOString() };
          await save(response);
          if (!result.complete) throw Error("Incomplete response (check status, text, model and usage)");
          if (returnedModel !== model)
            throw Error("Unexpected model in response. Check the recorded model before comparing.");
          if (task) {
            console.log(model, effort, "review the response in", path);
            continue;
          }
          let answers;
          try {
            answers = JSON.parse(result.text.trim().replace(/^\x60{3}(?:json)?\s*|\s*\x60{3}$/gi, ""));
          } catch {
            throw Error("Invalid JSON response");
          }
          const missed = review(answers, ids);
          await save({ ...response, answers, missed });
          const total = ids.length;
          console.log(
            model,
            effort,
            total - missed.length + "/" + total,
            "review:",
            missed.join(", ") || "none",
          );
          if (missed.length) process.exitCode = 1;
        } catch (e) {
          const error = e instanceof Error ? e.message : "Request failed";
          await save({ finished: new Date().toISOString(), ...response, error });
          console.error(model, effort, error);
          process.exitCode = 1;
        }
      }
    }),
);

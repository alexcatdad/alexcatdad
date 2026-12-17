import { expect, test } from "bun:test";
import { parseResponse, requestFor } from "./provider";
import { selection } from "./validation";

test("omitted selectors allow batches but empty arguments never broaden them", () => {
  expect(selection([]).selected).toEqual([]);
  expect(selection(["gpt-6-luna", "low", "cats"]).selected).toEqual(["gpt-6-luna", "low", "cats"]);
  for (const mode of ["--pdf", "--voice-cv", "--recruiter"]) {
    expect(selection([mode, "claude-sonnet-5-5", "medium"]).mode).toBe(mode);
    expect(() => selection([mode, "", "low"])).toThrow();
    expect(() => selection([mode, "gpt-6-luna", ""])).toThrow();
  }
  for (const args of [[""], ["", "low"], ["gpt-6-luna", ""], ["gpt-6-luna", "low", ""]])
    expect(() => selection(args)).toThrow();
});

const metadata = { model: "example", usage: { input_tokens: 10, output_tokens: 2 } };
const openai = {
  ...metadata,
  status: "completed",
  output: [
    { type: "reasoning", text: "ignored" },
    { type: "message", content: [{ type: "output_text", text: "answer" }] },
  ],
};
const anthropic = {
  ...metadata,
  stop_reason: "end_turn",
  content: [
    { type: "thinking", text: "ignored" },
    { type: "text", text: "answer" },
  ],
};

test("provider responses need visible text, successful completion, model and usage", () => {
  for (const provider of ["openai", "anthropic"] as const) {
    const data = { openai, anthropic }[provider];
    const parse = (overrides: object) => parseResponse(provider, { ...data, ...overrides });
    expect(parse({})).toMatchObject({ ...metadata, complete: true, text: "answer" });
    for (const fields of [
      { model: undefined },
      { model: " " },
      { usage: undefined },
      { usage: {} },
      { usage: [] },
      { usage: { input_tokens: 1 } },
      { usage: { input_tokens: -1, output_tokens: 2 } },
    ])
      expect(parse(fields)).toMatchObject({ complete: false, text: "answer" });
    expect(parse({ status: "incomplete", stop_reason: "max_tokens" })).toMatchObject({
      complete: false,
      text: "answer",
    });
    expect(parse({ output: [], content: [] }).complete).toBe(false);
  }
});

test("refusals never count as completed answers", () => {
  const refusal = { type: "refusal", text: "declined" };
  expect(
    parseResponse("openai", {
      ...openai,
      output: [{ type: "message", content: [refusal] }],
    }).complete,
  ).toBe(false);
  expect(
    parseResponse("openai", {
      ...openai,
      output: [...openai.output, { type: "message", content: [refusal] }],
    }).complete,
  ).toBe(false);
  expect(parseResponse("anthropic", { ...anthropic, stop_reason: "refusal" }).complete).toBe(false);
});

test("the two providers receive the same single user request without tools or prior context", () => {
  const input = "One synthetic question and the attached profile";
  const open = requestFor("gpt-example", "low", input, 2500);
  const ant = requestFor("claude-example", "low", input, 2500);
  expect(open.body).toEqual({
    model: "gpt-example",
    input,
    store: false,
    service_tier: "default",
    reasoning: { effort: "low" },
    max_output_tokens: 2500,
  });
  expect(ant.body).toEqual({
    model: "claude-example",
    messages: [{ role: "user", content: input }],
    output_config: { effort: "low" },
    max_tokens: 2500,
  });
});

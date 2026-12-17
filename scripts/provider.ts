export type Effort = "low" | "medium";

export function requestFor(model: string, effort: Effort, input: string, limit?: number) {
  if (model.startsWith("claude-")) {
    return {
      provider: "anthropic" as const,
      command: ["ant", "messages", "create", "--format", "json"],
      body: {
        model,
        messages: [{ role: "user", content: input }],
        max_tokens: limit ?? 4500,
        output_config: { effort },
      },
    };
  }
  return {
    provider: "openai" as const,
    command: ["openai", "responses", "create", "--request-file", "-", "--format", "json"],
    body: {
      model,
      input,
      store: false,
      service_tier: "default",
      reasoning: { effort },
      max_output_tokens: limit ?? 5000,
    },
  };
}

type Request = ReturnType<typeof requestFor>;
type Part = { type: string; text?: string; content?: Part[] };

export function parseResponse(
  provider: Request["provider"],
  response: {
    model: string;
    usage: Record<string, unknown>;
    content?: Part[];
    output?: Part[];
    stop_reason?: string;
    status?: string;
    service_tier?: string;
  },
) {
  const anthropic = provider === "anthropic";
  const parts = anthropic
    ? response.content
    : response.output?.filter((item) => item.type === "message").flatMap((item) => item.content ?? []);
  const text = (parts ?? [])
    .filter(
      (part) => part.type === (anthropic ? "text" : "output_text") && typeof part.text === "string",
    )
    .map((part) => part.text)
    .join("\n");
  const status = anthropic ? response.stop_reason : response.status;
  const hasModel = typeof response.model === "string" && response.model.trim().length > 0;
  const hasUsage = [response.usage?.input_tokens, response.usage?.output_tokens].every(
    (value) => typeof value === "number" && Number.isSafeInteger(value) && value >= 0,
  );
  const refused = parts?.some((part) => part.type === "refusal");
  return {
    text,
    model: response.model,
    usage: response.usage,
    status,
    serviceTier: response.service_tier,
    complete:
      hasModel &&
      hasUsage &&
      !refused &&
      Boolean(text.trim()) &&
      status === (anthropic ? "end_turn" : "completed"),
  };
}

// Only retain public response text and usage. Never persist auth configuration or raw CLI errors.
export async function send({ provider, command, body }: Request) {
  const proc = Bun.spawn(command, {
    stdin: new Blob([JSON.stringify(body)]),
    stdout: "pipe",
    stderr: "pipe",
    timeout: 120_000,
    killSignal: "SIGKILL",
  });
  const [stdout, stderr, exitCode] = await Promise.all([
    proc.stdout.text(),
    proc.stderr.text(),
    proc.exited,
  ]);
  if (exitCode !== 0) {
    const reason = /insufficient.quota|billing|balance|credits? (?:limit|exhausted)/i.test(stderr)
      ? "billing"
      : /429|rate.limit/i.test(stderr)
        ? "rate limit"
        : /401|unauthorized|authentication/i.test(stderr)
          ? "authentication"
          : "CLI failure";
    throw Error(`${provider}: ${reason} (exit ${exitCode})`);
  }
  try {
    return parseResponse(provider, JSON.parse(stdout));
  } catch {
    throw Error(`${provider}: invalid response`);
  }
}

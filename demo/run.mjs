/**
 * gitclaw demo: stream one short query against this repo as the agent definition.
 * Requires ANTHROPIC_API_KEY or OPENAI_API_KEY (see gitclaw / pi-ai providers).
 *
 * Run: npm install && npm run demo
 */
import { query } from "gitclaw";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const hasKey = Boolean(
  process.env.ANTHROPIC_API_KEY ||
  process.env.OPENAI_API_KEY ||
  process.env.GOOGLE_GENERATIVE_AI_API_KEY,
);

if (!hasKey) {
  console.log("Repo Sage — gitclaw demo (offline check)");
  console.log(
    JSON.stringify(
      {
        agentDir: root,
        hint: "Set ANTHROPIC_API_KEY or OPENAI_API_KEY, then npm run demo again to stream a live reply.",
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

const model = process.env.GITCLAW_MODEL ?? "openai:gpt-4";

for await (const msg of query({
  prompt:
    "You are defined by this repo's gitagent files. In one short paragraph, who are you and what is your main job?",
  dir: root,
  model,
  maxTurns: 3,
})) {
  if (msg.type === "delta") process.stdout.write(msg.content);
  if (msg.type === "assistant") console.log("\n");
  if (msg.type === "system" && msg.subtype === "error") {
    console.error(msg.content);
  }
}

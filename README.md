# Repo Sage (`repo-sage`)

gitagent definition for a repository-steward AI: validates gitagent repos, exports prompts, and runs structured hygiene passes.

## Prerequisites

- **Node.js 18+** — Check: `node --version`
- **npm 9+** — Check: `npm --version`
- **Git** — For version control
- **API Key** — `OPENAI_API_KEY` (or `ANTHROPIC_API_KEY`)

> **Windows tip:** The gitagent CLI requires LF line endings. Running `npm run validate` auto-normalizes CRLF to LF (see `scripts/normalize-skill-line-endings.mjs`).

---

## Setup & Validation

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Validate Agent Definition

```bash
npm run validate
```

Checks `agent.yaml`, `SOUL.md`, `RULES.md`, and all skills in `skills/*/SKILL.md`.

### Step 3: View Agent Info

```bash
npm run info
```

Displays manifest, skills, tools, and configuration.

---

## Test Locally

### Option A: One-Shot Demo (Non-Interactive)

```bash
export OPENAI_API_KEY="sk-your-key-here"
npm run demo
```

**What it does:**

- Loads agent definition from this directory
- Asks: _"In one short paragraph, who are you and what is your main job?"_
- Streams response from GPT-4
- Exits

**With a specific model:**

```bash
export OPENAI_API_KEY="sk-your-key-here"
GITCLAW_MODEL="openai:gpt-4" npm run demo
```

### Option B: Interactive Chat

```bash
export OPENAI_API_KEY="sk-your-key-here"
npx gitclaw --dir .
```

Then type your queries at the prompt. Available commands:

- `/skills` — List all skills
- `/plugins` — List plugins
- `/memory` — View agent memory
- `/quit` — Exit

---

## Environment Variables

| Variable                       | Required | Default        | Purpose                  |
| ------------------------------ | -------- | -------------- | ------------------------ |
| `OPENAI_API_KEY`               | Yes\*    | —              | OpenAI API key           |
| `ANTHROPIC_API_KEY`            | Yes\*    | —              | Anthropic API key        |
| `GITCLAW_MODEL`                | No       | `openai:gpt-4` | Override model           |
| `GOOGLE_GENERATIVE_AI_API_KEY` | No       | —              | Google Gemini (optional) |

\*Use either OpenAI or Anthropic (or Google).

---

## Troubleshooting

| Problem                                                   | Solution                                                                          |
| --------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `npm: command not found`                                  | Install Node.js: https://nodejs.org                                               |
| `Cannot read properties of undefined (reading 'timeout')` | Ensure `agent.yaml` has `runtime:` section with `max_turns` and `timeout` defined |
| `OPENAI_API_KEY is not set`                               | Run: `export OPENAI_API_KEY="sk-..."`                                             |
| Validation fails on Windows                               | Run `npm run validate` — auto-fixes line endings                                  |
| Agent not responding                                      | Check API key validity and account credits                                        |

---

## Quick Command Reference

```bash
# Full setup
npm install && npm run validate && npm run info

# Run demo (requires API key)
export OPENAI_API_KEY="sk-..."
npm run demo

# Interactive mode
npx gitclaw --dir .

# Validate only
npm run validate

# View agent info
npm run info
```

## Optional: clawless

Skills are Node/`npx`-friendly; avoid Python or system binaries in custom tooling for browser WebContainer runs.

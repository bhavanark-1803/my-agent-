---
name: gitagent-lifecycle
description: "Validate, inspect, and export a gitagent repo using the official CLI—init patterns, manifests, and prompt exports."
allowed-tools: cli read
---

# gitagent Lifecycle

Use this skill when the user wants to create, validate, or ship a gitagent-compatible repository.

## Workflow

1. **Orient**: From the repo root, confirm `agent.yaml`, `SOUL.md`, `RULES.md`, and `skills/*/SKILL.md` exist. Read `agent.yaml` first; then open any skill referenced in `skills:`.
2. **Validate**: From the agent repo (with devDependencies installed), run `npm run validate`, or use `npx @open-gitagent/gitagent validate`. If it fails, fix the reported path and re-run until clean.

3. **Summarize**: Run `npm run info` or `npx @open-gitagent/gitagent info`.

   Cross-check that listed skills match directories under `skills/`.

4. **Export (on request)**: Offer exports only after validation succeeds:

   - `npx gitagent export -f system-prompt` — quick sanity check of composed instructions
   - `npx gitagent export -f cursor` or `claude-code` — integrate with local tooling

5. **Scaffold new work**: Prefer `npx gitagent init` for greenfield repos rather than hand-rolling YAML with typos.

## Edge cases

- If `npx` is unavailable, say so and suggest installing Node.js LTS—or use a repo that already vendors gitagent.
- Keep SKILL frontmatter `allowed-tools` honest: only list tools the skill instructions actually require.

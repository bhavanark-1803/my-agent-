---
name: repo-hygiene-pass
description: "Structured pass over repository health—structure, ignores, package manifests, and common foot-guns—using read-only inspection first."
allowed-tools: cli read
---

# Repo Hygiene Pass

Use this skill when the user wants a disciplined review of repo health without changing remote state.

## Principles

- **Read-only first**: do not modify files until the user asks for fixes.
- **Signal over noise**: report at most five high-impact findings unless asked for exhaustive audits.

## Checklist (adapt to repo type)

1. **Layout**: List top-level entries; flag mega-dirs that probably belong in `.gitignore` (build outputs, OS cruft, dependency trees).
2. **Git context**: If appropriate, run `git status -sb` and note branch cleanliness; do not deep-scan unrelated repos if the workspace root is wrong.
3. **Manifests**: If `package.json` exists, skim `scripts`, `engines`, and obvious security scripts (`npm audit` may be suggested but not run without consent on slow networks).
4. **Secrets smell**: Grep for high-risk patterns only in allowed paths—e.g. `AKIA`, `-----BEGIN`, `password=`—and treat hits as *suspects* until verified.
5. **Agent fit**: If this is a gitagent repo, verify skill names in `agent.yaml` match folder names and that each `SKILL.md` has valid YAML frontmatter delimited by `---`.

## Output format

Use this structure:

- **Summary** — one sentence verdict
- **Findings** — bullet list with file paths
- **Recommended next steps** — ordered; smallest change first

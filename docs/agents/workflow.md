# Workflow: mattpocock-skills and pstack together

Two skill packs are installed. They overlap, so each phase has one owner. Pick the owner below. Do not run both on the same step.

- **mattpocock-skills** (`/mattpocock-skills:…`): shaping work and tracking it. Owns the issue tracker, specs, tickets, labels and the PR body.
- **pstack** (`/pstack:…`): proving that code works. Owns the verification skill and adversarial review.

Most skills in both packs only run when the user types them. Claude cannot start them with the Skill tool. When a step needs one, Claude names the exact command and the user types it.

## Who owns each phase

| Phase | Owner | Skill |
|---|---|---|
| Sharpen an idea | mattpocock | `/grill-with-docs`, `/research`, `/prototype` |
| Spec and tickets | mattpocock | `/to-spec`, `/to-tickets` |
| Prove the app runs and behaves | pstack | `/pstack:create-verification-skill` once, then `/pstack:maintain-verification-skill` when screens or flows change |
| Build one ticket | one of the two, never both | see "Choosing the builder" |
| Review for spec and standards | mattpocock | `/code-review main` |
| Review by trying to break it | pstack, risky tickets only | `/pstack:interrogate` |
| PR body | mattpocock | `/pr` (Summary, Evidence, Merge Danger) |
| Look back | mattpocock | `/retro` |

## Choosing the builder

- **Default: `/implement #N`.** It reads the ticket, drives `/tdd` and `/code-review`, and commits. Use it for UI, docs and plain CRUD tickets.
- **`/pstack:poteto-mode` for risky logic:** data deletion, locks and concurrency, auth and PINs, retention and anything a bug could silently corrupt. It designs the data shape first and delegates code to a subagent.
- One builder per ticket. Each ticket runs in a fresh session (`/clear` between tickets).

## Starting a pstack run in this repo

pstack does not read this repo's context or know its tracker. Begin the prompt with:

> Read the ticket and its parent spec, `GLOSSARY.md` and the ADRs it names first. Use the glossary words. Do not push, open a PR or merge without my OK. Do not run `/no-comments` (this repo follows antislop-code). Do not use the pstack PR playbook; I will use `/pr`. Verify with the verify-antriaja skill on an isolated stack.

## Why not `/pstack:no-comments`

It conflicts with antislop-code. Its fix step edits application code (it removes "named workarounds"), while antislop-code allows only comment changes. It also deletes comments that stay ambiguous, including the ones antislop-code protects: concurrency, security, protocol and workaround notes. This repo relies on those, such as the registration lock level and the body and NUL limits. If a comment review is wanted, ask for a report only and apply the changes by hand under antislop-code.

## Verifying before a PR

- Use the project verification skill from `/pstack:create-verification-skill`. It runs against an isolated Compose project (`-p antriaja-<name>`, another port), never the user's running `antriaja` stack.
- Browser checks use browser-harness (run `chromium-automation-start` first).
- Say what ran and what did not.

## Rules that stay in force

- Confirm before push, deploy, delete, PR and merge. pstack's "never block on the human" does not override this.
- Never read or print secrets.
- Legal facts stay marked `[PERLU DICEK AHLI HUKUM]` until a lawyer checks them.
- antislop applies to UI, copy and code comments.

## Pilot, then decide

Ticket #20 is the pilot for the pstack builder. The next comparable ticket uses `/implement`. Compare tests added, review findings, and fixes needed after the PR. Record the result below, then keep the better builder as the default.

Result: not yet run.

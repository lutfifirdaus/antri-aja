# 0005. Panitia is the controller, the operator is the processor

Status: accepted (2026-12-02)

## Context

AntriAja stores participant names and phone numbers. Indonesian law (UU PDP No. 27/2022) assigns duties to the controller and the processor. Instances can be run by the project owner or by a self-hoster, so the roles must be clear. See `docs/research/uu-pdp.md`. This is an engineer's reading, not legal advice.

## Decision

- The **panitia** is the controller of participant data. It decides the purpose and answers requests from participants.
- The **operator** is the processor. It acts on the panitia's instructions, keeps the system secure, logs requests and tells the panitia of a breach within 24 hours of confirming it.
- The operator is the controller of the **Admin** Google accounts and of IPs in `pin_attempts`, because it runs the allowlist and the lockout.
- The hosted instance's Privasi and Syarat pages cover the hosted instance only. A self-hoster publishes their own.
- Consent is the working legal basis. Whether consent or contract fits better is [PERLU DICEK AHLI HUKUM].

## Consequences

- The panitia, not the operator, decides on a person's request. The product gives the admin the tools: export and delete one participant, each logged.
- Open legal points (liability caps, cross-border transfer to Cloudflare and Google, staff-ticked consent) stay flagged until a lawyer reviews them.

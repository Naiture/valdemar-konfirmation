---
paths: "**/*"
description: Quality standards and engineering culture
alwaysApply: true
---

# Quality

Quality standards and engineering culture. These principles apply to all code and content.

## Local Development

- **Preview:** `python3 -m http.server 8080` or `npx wrangler pages dev ./`
- **Deploy:** `~/tools/bin/wrangler pages deploy ./ --project-name=[project-name]`
- **GitHub CLI:** `~/tools/bin/gh`
- **Wrangler CLI:** `~/tools/bin/wrangler`

## Estimation

- **Always estimate before implementing.** Discuss scope with the user first.
- **Scale:** 1 point = ~45K tokens of agent work
  - 1 point (~45K): Small fix, simple change
  - 2 points (~90K): Simple task, single responsibility
  - 3 points (~135K): Medium task, multiple files
  - 5 points (~225K): Large task, complex logic
  - 8 points (~360K): Should probably be split up
- **Always use Opus 4:** All subagents run on Opus 4 (model: inherit). Never use haiku or sonnet.
- **No surprises:** If a task exceeds its estimate, stop and inform the user.

## Implementation

1. **Zero Tolerance:** Fix ALL findings before requesting review. No warnings, no errors, no known issues. The codebase must be clean. Never submit code with known problems.

2. **Boy Scout Rule:** Always leave the codebase cleaner than you found it. If you see a pre-existing issue, even if completely unrelated to your task, fix it.

3. **Pull the Andon Cord:** If you are blocked and cannot make progress, stop immediately and report the problem clearly. Do not work around fundamental issues.

4. **Evidence-Based Decisions:** Every code decision should be backed by:
   - A rule from `.claude/rules/`
   - An established pattern in the codebase
   - A well-established best practice
   If you cannot cite a reason, question whether the change is needed.

5. **Vertical Slices:** Every task should be a complete, working increment:
   - Works end-to-end even if limited in scope
   - Does not break existing functionality
   - Can be reviewed and committed independently
   - Delivers user-visible value when possible

## Code Review

- **Mandatory:** Every change MUST be reviewed by the reviewer agent before telling the user it is done
- If the reviewer rejects: fix all findings, then resubmit. Repeat until approved.
- Reviews check against rules in `.claude/rules/`
- No subjective feedback, only objective findings
- Reject on any deviation from standards

## Commit Standards

- One commit per task
- Imperative mood, sentence case ("Add contact form" not "added contact form")
- No trailing period
- No `feat:` or `fix:` prefixes
- Descriptive enough to understand without reading the diff

### Examples

```
# Good
Add responsive hero section with parallax background
Fix navigation keyboard accessibility on mobile
Implement contact form with validation

# Bad
fixed stuff
WIP
update
feat: Added the hero section.
```

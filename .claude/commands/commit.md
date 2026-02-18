---
description: "Commit changes with a well-formatted message"
---

# Commit Changes

Follow these steps to commit the current changes:

1. Run `git status` to see all changes (never use -uall flag)
2. Run `git diff` to see staged and unstaged changes
3. Run `git log --oneline -5` to see recent commit message style

4. Analyze the changes and draft a commit message:
   - Use imperative mood ("Add", "Fix", "Update", not "Added", "Fixed")
   - Sentence case (capitalize first word only)
   - No trailing period
   - No feat:/fix:/chore: prefixes
   - Focus on WHY, not WHAT
   - Keep under 72 characters

5. Stage relevant files (prefer specific files over `git add -A`)
6. Create the commit:
```bash
git commit -m "$(cat <<'EOF'
Your commit message here

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>
EOF
)"
```

7. Run `git status` to verify the commit succeeded

IMPORTANT: Never commit .env files or files containing secrets.

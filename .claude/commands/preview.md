---
description: "Start a local development server to preview the site"
---

# Preview Site Locally

1. Read CLAUDE.md to determine site mode

2. For plain HTML mode:
```bash
cd /Users/chris/Documents/GitHub/[current-repo]
python3 -m http.server 8080
```

3. Tell the user:
   - **Local URL:** http://localhost:8080
   - Press Ctrl+C to stop the server

Alternative (if wrangler is available):
```bash
~/tools/bin/wrangler pages dev ./ --port 8080
```

---
description: "Deploy the current site to Cloudflare Pages"
---

# Deploy to Cloudflare Pages

1. Read CLAUDE.md to get the site name slug
2. Verify all files are saved and committed
3. Check if Cloudflare Pages project exists:
```bash
~/tools/bin/wrangler pages project list 2>&1 | grep [SITE_NAME_SLUG]
```

4. If project doesn't exist, create it:
```bash
~/tools/bin/wrangler pages project create [SITE_NAME_SLUG]
```

5. Deploy:
```bash
~/tools/bin/wrangler pages deploy ./ --project-name=[SITE_NAME_SLUG]
```

6. Report the deployment URL to the user:
   - Production: https://[SITE_NAME_SLUG].pages.dev
   - Note: Custom domain setup requires Cloudflare dashboard

If wrangler is not authenticated, tell the user to run:
```bash
~/tools/bin/wrangler login
```

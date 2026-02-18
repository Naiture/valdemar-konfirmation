# Cloudflare Pages Quick Reference

## CLI Tools

Always use the local tool binaries, not global installations:

```bash
~/tools/bin/wrangler   # Wrangler CLI
~/tools/bin/gh         # GitHub CLI
```

## Create a New Project

```bash
~/tools/bin/wrangler pages project create [project-name]
```

The project name becomes part of the default URL: `[project-name].pages.dev`

## Deploy

```bash
~/tools/bin/wrangler pages deploy ./ --project-name=[project-name]
```

This deploys the current directory as a production deployment (when on the main branch).

## Preview Deployments

Push to a non-main branch and deploy to get a preview URL:

```bash
~/tools/bin/wrangler pages deploy ./ --project-name=[project-name] --branch=preview
```

Preview URLs follow the pattern: `[branch].[project-name].pages.dev`

## Custom Domain

Custom domains are configured manually in the Cloudflare dashboard:

1. Go to Workers & Pages > your project > Custom domains
2. Click "Set up a custom domain"
3. Enter the domain name
4. Cloudflare will provide DNS records to add
5. If the domain is already on Cloudflare, DNS records are added automatically

## Environment Variables

Environment variables are managed in the Cloudflare dashboard:

1. Go to Workers & Pages > your project > Settings > Environment variables
2. Add variables for Production and/or Preview environments
3. Variables are available at build time only (static sites have no server runtime)

For secrets that should not appear in code, always use dashboard environment variables rather than committing them to the repository.

## Local Preview

For local development without deploying:

```bash
python3 -m http.server 8080          # Simple static server
npx wrangler pages dev ./             # Wrangler local dev server (closer to production)
```

## Useful Commands

```bash
~/tools/bin/wrangler pages project list                    # List all projects
~/tools/bin/wrangler pages deployment list --project-name=[name]  # List deployments
~/tools/bin/wrangler pages deployment tail --project-name=[name]  # Stream logs
```

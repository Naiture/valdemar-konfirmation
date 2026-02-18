---
description: "Create a new website project from a description. Usage: /new-site <name> [description]"
---

# New Site: $ARGUMENTS

## Instructions

You are creating a new website project. Follow these steps precisely.

### STEP 1: Parse Input

Parse the arguments to extract:
- **name**: The first word (slug format, e.g., "tandlaege-aalborg")
- **description**: Everything after the name (optional)

If no arguments provided, ask the user:
1. What is the site name? (slug format)
2. Describe the website (purpose, audience, content)

### STEP 2: Gather Design Requirements

Use AskUserQuestion to ask:

**Question 1 - Style:**
"Hvilken stil skal siden have?" / "What style should the site have?"
Options:
- "Professionel og ren" (blues, whites, Inter font)
- "Varm og indbydende" (earth tones, warm whites, serif font)
- "Moerk og mystisk" (dark backgrounds, gold accents, elegant serif)
- "Moderne og fed" (vibrant colors, bold typography)

**Question 2 - Pages:**
"Hvilke sider skal der vaere?" / "What pages do you need?"
Options:
- "Kun forside (landing page)"
- "Forside + Om os + Kontakt"
- "Forside + Ydelser/Services + Om os + Kontakt"
- "Andet (beskriv)"

**Question 3 - Language:**
"Hvilket sprog?" / "What language?"
Options:
- "Dansk"
- "Engelsk"
- "Begge"

### STEP 3: Create Repository

Run these commands:
```bash
cd /Users/chris/Documents/GitHub
~/tools/bin/gh repo create [name] --template Naiture/site-template --public --clone
cd /Users/chris/Documents/GitHub/[name]
```

If the template flag doesn't work (repo may not be marked as template yet), instead:
```bash
cd /Users/chris/Documents/GitHub
~/tools/bin/gh repo create [name] --public --clone
cd /Users/chris/Documents/GitHub/[name]
```
Then copy all files from `/Users/chris/Documents/GitHub/site-template/` (excluding .git) into the new repo.

### STEP 4: Customize CLAUDE.md

Read the CLAUDE.md file and replace ALL placeholders:
- `[SITE_NAME]` -> Proper name (e.g., "Tandlaege Aalborg")
- `[DESCRIPTION]` -> User's description
- `[CLIENT_NAME]` -> Ask or use "Chris" as default
- `[CLIENT_CONTACT]` -> Ask or use "Self" as default
- `[LANGUAGE]` -> "da" or "en"
- `[DOMAIN]` -> "[name].pages.dev" as default
- `[REPO_NAME]` -> The repo name
- `[AESTHETIC]` -> From design choice
- `[PRIMARY_COLORS]` -> Based on design choice
- `[TYPOGRAPHY]` -> Based on design choice
- `[MOOD]` -> Based on design choice
- `[PAGES_LIST]` -> Markdown checkbox list of pages
- `[CONTENT_NOTES]` -> From description
- `[SITE_NAME_SLUG]` -> The slug name

### STEP 5: Customize Design Tokens

Read `css/tokens.css` and update the color palette and typography based on the design choice:

**Professionel og ren:**
- bg-primary: #FFFFFF, bg-secondary: #F5F7FA, accent-primary: #1B4F72, accent-secondary: #2980B9
- font-heading: 'Inter', system-ui, sans-serif

**Varm og indbydende:**
- bg-primary: #FFFBF5, bg-secondary: #F5EDE3, accent-primary: #8B5E3C, accent-secondary: #D4A574
- font-heading: 'Playfair Display', Georgia, serif

**Moerk og mystisk:**
- bg-primary: #0a1628, bg-secondary: #1a1f3d, text-primary: #E8E4DF, accent-primary: #c4a35a, accent-secondary: #7BA7BC
- font-heading: 'Cinzel', Georgia, serif

**Moderne og fed:**
- bg-primary: #FFFFFF, bg-secondary: #F0F0F0, accent-primary: #FF4D4D, accent-secondary: #4D4DFF
- font-heading: 'Space Grotesk', system-ui, sans-serif

Also update the Google Fonts link in index.html to match.

### STEP 6: Customize Site Identity Rules

Read `.claude/rules/site-identity.md` and replace placeholders:
- `[TARGET_AUDIENCE]` -> From description
- `[TONE_OF_VOICE]` -> Based on design choice and description
- `[CONTENT_RULES]` -> Based on language and description
- `[SEO_KEYWORDS]` -> Infer from description
- `[LOCAL_SEO]` -> Infer city/region if mentioned
- `[STRUCTURED_DATA_TYPE]` -> Infer (LocalBusiness, Organization, etc.)
- `[LANGUAGE]` / `[LANG_CODE]` -> Based on language choice

### STEP 7: Customize HTML Content

Read `index.html` and replace all bracket placeholders with initial content:
- `[SITE_NAME]` -> Site name
- `[TAGLINE]` -> Generate based on description
- `[HERO_DESCRIPTION]` -> Generate based on description
- `[CTA_TEXT]` -> Generate based on site type
- Feature cards -> Generate 3 relevant features
- About section -> Generate initial about text
- Footer -> Fill in with site info

Use the content-writer agent (Task tool with subagent_type=content-writer) to generate high-quality content if available, otherwise write it directly.

### STEP 8: Create Additional Pages

If the user selected multiple pages, for each additional page:
1. Copy the structure from index.html
2. Customize the content section for that page type
3. Update navigation in ALL pages to include links to all pages

### STEP 9: First Commit and Push

```bash
cd /Users/chris/Documents/GitHub/[name]
git add -A
git commit -m "Initialize [name] from site-template"
git push -u origin main
```

### STEP 10: Report

Tell the user:

---
**Site created successfully!**

- **Repo:** https://github.com/Naiture/[name]
- **Local:** /Users/chris/Documents/GitHub/[name]
- **Preview:** Run `/preview` to see it locally
- **Deploy:** Run `/deploy` to publish to Cloudflare Pages

**Next steps:**
1. Run `/preview` to review the site locally
2. Customize content and design as needed
3. Run `/deploy` when ready to go live
---

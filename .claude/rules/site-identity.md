---
paths: "**/*.html,**/*.css,**/*.js"
description: "Site-specific identity, tone of voice, and design constraints. TEMPLATE - customize per site."
alwaysApply: false
---

# Site Identity

Site-specific identity, tone of voice, and design constraints. Customize this file for each project.

## Audience

[TARGET_AUDIENCE]

## Tone of Voice

[TONE_OF_VOICE]

## Design Constraints

Follow the design direction defined in CLAUDE.md:
- Aesthetic, colors, typography, and mood are specified there
- All visual values must use CSS custom properties from `tokens.css`
- Maintain visual consistency across all pages

## Content Rules

[CONTENT_RULES]

## SEO

- **Focus keywords:** [SEO_KEYWORDS]
- **Local SEO:** [LOCAL_SEO]
- **Structured data:** [STRUCTURED_DATA_TYPE]
- Every page must have a unique `<title>` and `<meta name="description">`
- Use Open Graph and Twitter Card meta tags on all pages

## Language

- **Primary language:** [LANGUAGE]
- Set `<html lang="[LANG_CODE]">` on every page
- All user-facing text in the primary language
- Code comments may be in English

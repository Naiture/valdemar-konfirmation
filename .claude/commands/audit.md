---
description: "Run accessibility, performance, and SEO audit on the current site"
---

# Site Audit

1. Check if a local server is running, if not start one:
```bash
python3 -m http.server 8080 &
```

2. Run a manual audit by reading all HTML files and checking:

**Accessibility (WCAG AA):**
- [ ] All images have alt text
- [ ] Color contrast meets 4.5:1 ratio
- [ ] All interactive elements are keyboard accessible
- [ ] Skip-to-content link present
- [ ] aria-labels on interactive elements
- [ ] Semantic HTML structure (header, main, nav, footer)
- [ ] Form labels associated with inputs
- [ ] Focus indicators visible

**SEO:**
- [ ] Title tag present and descriptive
- [ ] Meta description present
- [ ] OG tags present (og:title, og:description, og:image)
- [ ] H1 tag present (one per page)
- [ ] Heading hierarchy correct (h1 > h2 > h3)
- [ ] Alt text on images
- [ ] Structured data (JSON-LD) if applicable

**Performance:**
- [ ] No render-blocking resources
- [ ] Images optimized (proper format, lazy loading)
- [ ] CSS and JS minimized
- [ ] Fonts preloaded/optimized

**Responsive:**
- [ ] Works at 375px (mobile)
- [ ] Works at 768px (tablet)
- [ ] Works at 1440px (desktop)
- [ ] No horizontal scrolling
- [ ] Touch targets >= 44px

3. Report findings categorized as:
   - **Critical** (must fix before deploy)
   - **Warning** (should fix)
   - **Info** (nice to have)

4. Delegate fixes to the appropriate agent (designer for visual/CSS, content-writer for SEO/content)

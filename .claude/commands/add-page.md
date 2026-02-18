---
description: "Add a new page to the current site. Usage: /add-page <name>"
---

# Add Page: $ARGUMENTS

1. Read CLAUDE.md for site mode, design direction, and language
2. Read index.html to understand the existing page structure (header, nav, footer)

3. Create a new HTML file: `[name].html`
   - Copy the header, nav, and footer from index.html exactly
   - Create a main content section appropriate for the page type:
     - "about" / "om-os" -> About section with text and optional image
     - "contact" / "kontakt" -> Contact form + address/phone/email info
     - "services" / "ydelser" -> Service cards grid
     - "pricing" / "priser" -> Pricing table
     - "blog" -> Blog listing
     - Other -> Generic content section
   - Use the same CSS classes and design tokens

4. Update navigation in ALL existing HTML files:
   - Add a link to the new page in the nav
   - Ensure active state works correctly

5. Update CLAUDE.md:
   - Add the new page to the Pages list with a checkbox

6. Use the content-writer agent to generate appropriate initial content for the page

7. Use the reviewer agent to verify the new page meets quality standards

8. Report to the user what was created

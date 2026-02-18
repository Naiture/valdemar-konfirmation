---
description: "Add a reusable component to the site. Usage: /add-component <name>"
---

# Add Component: $ARGUMENTS

1. Read CLAUDE.md for design direction
2. Read css/tokens.css for available design tokens
3. Read css/style.css for existing component patterns

4. Create the component by adding CSS to style.css and documenting the HTML pattern.

   Common components:
   - "hero" -> Full-width hero with background, title, subtitle, CTA
   - "testimonials" -> Grid of testimonial cards with quotes and names
   - "pricing" -> Pricing table with 2-4 tiers
   - "faq" -> Accordion FAQ section
   - "contact-form" -> Styled form with name, email, message, submit
   - "feature-cards" -> Grid of cards with icons, titles, descriptions
   - "cta-banner" -> Full-width call-to-action banner
   - "gallery" -> Image grid/masonry layout
   - "team" -> Team member cards with photo, name, role

5. Add the CSS classes to css/style.css with:
   - All values using CSS custom properties
   - Responsive design (mobile-first)
   - Accessibility (focus states, contrast)
   - Transitions/animations where appropriate

6. Document the component:
   - Add a comment block in style.css with example HTML usage
   - Update CLAUDE.md with a note about the available component

7. Report to the user with the HTML snippet to use

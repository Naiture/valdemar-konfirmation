---
paths: "**/*.html,**/*.css,**/*.js"
description: Frontend development standards for website projects
alwaysApply: false
---

# Frontend

Standards and patterns for frontend development with vanilla HTML, CSS, and JavaScript.

## Design Tokens

All visual values MUST use CSS custom properties defined in `tokens.css`. Never hardcode colors, spacing, font sizes, or breakpoints directly in component styles.

```css
/* Good */
.card { background: var(--color-bg-surface); padding: var(--spacing-md); }

/* Bad */
.card { background: #f5f5f5; padding: 16px; }
```

## HTML

1. Semantic HTML5 elements are mandatory:
   - `<header>` for site and section headers
   - `<nav>` for navigation blocks
   - `<main>` for primary page content (one per page)
   - `<section>` for thematic groupings with a heading
   - `<article>` for self-contained content
   - `<footer>` for site and section footers
   - `<aside>` for tangentially related content

2. Proper heading hierarchy (h1 > h2 > h3) with exactly one `<h1>` per page

3. No inline styles or inline scripts

4. All images must have descriptive `alt` text (empty `alt=""` only for decorative images)

5. Skip-to-content link required as the first focusable element:
   ```html
   <a href="#main-content" class="skip-link">Skip to content</a>
   ```

## CSS

1. Mobile-first responsive design using `min-width` media queries:
   ```css
   .grid { grid-template-columns: 1fr; }

   @media (min-width: 768px) {
     .grid { grid-template-columns: 1fr 1fr; }
   }
   ```

2. Use Flexbox and Grid for layout, never floats

3. Consistent spacing using rem units via custom properties

4. Smooth transitions on interactive elements (hover, focus, active)

5. Use BEM-like naming or descriptive class names:
   ```css
   /* Good */
   .card__title { }
   .card__body { }
   .hero-section { }

   /* Bad */
   .ct { }
   .div3 { }
   ```

6. No CSS frameworks unless explicitly specified in CLAUDE.md

## JavaScript

1. ES6+ syntax only:
   - `const` and `let` (never `var`)
   - Arrow functions for callbacks
   - Template literals for string interpolation
   - `async`/`await` for asynchronous code
   - Destructuring where it improves clarity

2. No `console.log` in production code (use `console.error` for genuine error reporting only)

3. Clean event handling with `addEventListener` (no inline `onclick` attributes)

4. Proper error handling for all API calls and async operations

5. No frameworks unless explicitly specified in CLAUDE.md

## Accessibility (WCAG AA)

1. Color contrast ratios: minimum 4.5:1 for normal text, 3:1 for large text

2. All interactive elements must be keyboard accessible with visible focus indicators:
   ```css
   :focus-visible {
     outline: 2px solid var(--color-focus);
     outline-offset: 2px;
   }
   ```

3. ARIA labels on elements that lack visible text labels:
   ```html
   <button aria-label="Close menu">X</button>
   ```

4. Form inputs must have associated `<label>` elements

5. No keyboard traps in modals or interactive components

6. Reduced motion support:
   ```css
   @media (prefers-reduced-motion: reduce) {
     * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
   }
   ```

## Performance

1. Images optimized (WebP with fallback, proper sizing, `loading="lazy"` for below-fold)

2. Critical CSS inlined or loaded first

3. Scripts loaded with `defer` unless execution order matters

# Custom AC Studio — Build & Architecture Notes

## 1. Architecture Overview

The standalone website is delivered as a pure, zero-dependency static frontend:

- **`index.html`** — Semantic HTML5 document structured around accessible landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`), ARIA roles/labels, skip-to-content link, and clean editorial hierarchy.
- **`styles.css`** — Mobile-first CSS3 stylesheet using custom properties (`:root`), CSS Grid, Flexbox, `clamp()` fluid typography, single-level architectural contrast, compositor-only animations (`opacity`, `transform`), explicit `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` overrides.
- **`config.js`** — Plain global configuration object (`window.STUDIO_CONFIG`) loaded synchronously before `script.js` so business identity, contact info, social links, editable service notes, and verified testimonials can be updated without editing markup or logic.
- **`script.js`** — Self-contained IIFE written in standard vanilla ES6+ JavaScript with zero external dependencies.

No frameworks, preprocessors, bundlers, TypeScript, Tailwind, Bootstrap, package managers, or backend servers exist inside the standalone deliverable.

---

## 2. Page Sections & Structure

1. **Sticky Header & Mobile Drawer** — Clean single-row header containing wordmark, primary navigation links, primary *Request a Quote* CTA, and accessible full-screen mobile navigation drawer with keyboard focus trap.
2. **Hero (`#top`)** — Full-viewport (`100svh`) Japandi living room concept framed to keep the oak AC unit visible above the headline on both desktop and narrow mobile screens, paired with bottom-anchored typography, gradient scrim for contrast, primary/secondary actions, and illustrative concept disclosure.
3. **Brand Introduction & Craftsmanship (`#approach`)** — Explanation of hydro-dipping / water-transfer printing strictly on removable exterior casing panels, paired with two stacked `4:3` macro corner-wrap studies matching native image proportions.
4. **Before / After Transformation (`#transformation`)** — Interactive comparison slider comparing a matched plain-white AC room against a dark walnut hydro-dipped AC casing concept, with edge-fading badges so labels remain clear at extreme positions.
5. **Finish Library & Selector (`#finishes`)** — Interactive 6-finish selector (Natural Oak, Dark Walnut, White Calacatta Marble, Nero Black Marble, Honed Travertine Stone, Abstract Bronze Ink) with zoomed texture swatches focused directly on each AC casing, updating preview photography, series metadata, sheen direction, interior pairings, typical settings, and a pre-filling *Enquire About...* shortcut.
6. **Visual Archive / Gallery (`#gallery`)** — Uniform 3×2 desktop (2×3 tablet, 1-column mobile) `4:3` gallery grid linked to an accessible modal lightbox viewer so all captions align cleanly and no AC units are cropped.
7. **Concept Portfolio (`#portfolio`)** — Filterable showcase across `All`, `Homes`, `Hospitality`, `Offices`, and `Commercial` typologies (single-row filter bar on desktop), switching gracefully to a balanced horizontal split when filtered to one item. Every entry is clearly marked as a sample concept.
8. **Five-Step Process (`#process`)** — Balanced dark-surface workflow (`01. Enquiry`, `02. Consultation`, `03. Finish Selection`, `04. Customization`, `05. Handover`) reading editable handover and warranty wording from `config.js`.
9. **Audiences, Benefits & Testimonial-Ready Block (`#clients`)** — Dedicated sections for Homeowners, Interior Designers, Hotels & Hospitality, Architects, Property Developers, and Businesses; four practical hydro-dipping benefits; and a testimonial container that renders cleanly from `config.testimonials` or stays an honest empty-state notice when no approved quotes are configured.
10. **FAQ Accordion (`#faq`)** — Seven practical baseline Q&As using smooth height transitions and ARIA disclosure attributes.
11. **Quote Enquiry Form (`#quote`)** — Multi-field brief form with sticky desktop sidebar (WhatsApp listed first as primary channel, email second as alternative), client-side validation, optional image upload checks, balanced review/confirmation screen, manual WhatsApp/email preparation, and clipboard copy fallback.
12. **Footer & Back-to-Top** — Minimal editorial footer hydrated with optional contact/social links from `config.js` (WhatsApp first), plus a high-contrast back-to-top button that hides during downward reading on mobile to avoid covering text.

---

## 3. Interactive Behaviors & Accessibility (`script.js`)

| Feature | Behavior & Accessibility |
| --- | --- |
| **Sticky Header & Scroll Spy** | Adds `.is-scrolled` past 40px scroll offset. Tracks all `<section id="...">` blocks accurately, sets `aria-current="location"` on matching links, and clears stale underlines on unlinked sections (`#gallery`, `#clients`, `#quote`). |
| **Mobile Navigation Drawer** | Full-screen overlay dialog (`role="dialog"`, `aria-modal="true"`) with `trapFocus()` keyboard trapping (`Tab`/`Shift+Tab`), `aria-expanded`/`aria-hidden`, body scroll lock, document-level `Escape`-key close, and focus restoration to the menu trigger. |
| **Scroll Reveals** | Gentle opacity/translate entrance triggered by `IntersectionObserver`. Disabled when `prefers-reduced-motion: reduce` is active or `IntersectionObserver` is unavailable. |
| **Before / After Slider** | Native `<input type="range">` keyboard scrubbing (`ArrowLeft`/`ArrowRight`), direct touch/pointer dragging (`touch-action: pan-y`), edge-fading labels near 0%/100%, and quick preset buttons. |
| **Finish Selector** | Keyboard-navigable `role="tablist"` (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End`) with zoomed texture swatches and pre-filled quote jump link. |
| **Gallery Lightbox** | Modal viewer (`role="dialog"`, `aria-modal="true"`, blurred dark backdrop) with `trapFocus()` keyboard trapping, `aria-live="polite"` slide counter, Previous/Next buttons, backdrop click close, document-level `Escape` / `ArrowLeft` / `ArrowRight` keyboard controls, horizontal touchscreen swipe gestures (`>= 45px`, passive listeners, `touch-action: pan-y`), dynamic `src` management (no empty `src=""` on load), and focus restoration to the triggering card. |
| **Portfolio Filters** | Button group toggling `aria-pressed`, filtering via `hidden`, and adding `.is-single-result` for a balanced horizontal layout when one item is shown. |
| **FAQ Accordion** | Single-open disclosure pattern with `aria-expanded`/`aria-controls` and dynamic resize recalculation. |
| **Smart Back to Top** | Crisp bordered contrast over both Ivory and Espresso surfaces. On mobile (`<768px`), displays only when scrolling upward or near the footer to avoid obstructing body text; respects `prefers-reduced-motion`. |

---

## 4. Enquiry Form Validation & Preparation Behavior

- **Primary / Secondary Channel Hierarchy:** **WhatsApp** is the primary enquiry channel (`.btn-primary`, listed first in sidebar, review step, and footer). **Email** is the secondary alternative (`.btn-outline`, listed second). **Copy Summary** remains available as a reliable fallback.
- **Required text/select fields:** Full name (min 2 chars), email (basic RFC-style pattern), phone (7–16 numeric digits), customer type, project location, AC type, integer unit quantity (1–500), preferred finish, intended environment, and project description (min 10 chars).
- **Optional fields:** AC brand/model, tone/sheen design preferences, AC unit photos, and interior/reference images.
- **File validation:** Accepts `image/jpeg`, `image/png`, and `image/webp`. Defaults to maximum **4 files per input** and **5 MB per file** (configurable in `config.js` under `serviceNotes`). Displays selected filenames and sizes before submission.
- **No automatic backend delivery:** Submitting valid inputs hides `<form>`, reveals `#review-panel`, scrolls smoothly to `#quote`, and focuses `#review-heading` cleanly (avoiding an outline around the whole panel container). No `fetch()` calls, database writes, or third-party form endpoints are used.
- **Edit Details preservation:** Clicking *Edit Details* hides `#review-panel`, reveals `<form>` without calling `form.reset()` (preserving every entered field and selected file), scrolls smoothly back to `#quote` (respecting `prefers-reduced-motion`), and focuses the first field (`fullName`) with `preventScroll: true`.
- **Channel links:**
  - `https://wa.me/<digits>?text=...` URL prepared only when `config.whatsappNumber` contains at least 7 digits.
  - `mailto:` URL prepared with encoded subject and plain-text body only when `config.email` is non-empty.
  - If either contact field is blank in `config.js`, a visible setup alert instructs the owner what to fill in and keeps **Copy Summary** available.
  - Selected photo filenames are listed in the summary text with an explicit reminder that users must attach the actual files manually inside WhatsApp or Email.

---

## 5. Asset Organization (`assets/images/`)

All 16 images are stored locally using relative paths so the site works directly from the filesystem (`file://`):

- `hero/` — `hero-japandi-living.jpg` (16:9 hero interior)
- `transformations/` — `before-white-ac.jpg` & matched edited `after-walnut-ac.jpg` (16:9 slider pair)
- `finishes/` — `natural-oak.jpg`, `dark-walnut.jpg`, `white-marble.jpg`, `black-marble.jpg`, `travertine-stone.jpg`, `artistic-abstract.jpg` (4:3 product concepts)
- `interiors/` — `luxury-bedroom.jpg`, `boutique-hotel.jpg`, `executive-office.jpg`, `commercial-spa.jpg` (4:3 portfolio concepts)
- `craftsmanship/` — `walnut-macro.jpg`, `marble-macro.jpg` (4:3 close-up wrap details)
- `gallery/` — `dining-gallery.jpg` (4:3 dining showroom concept)

All 16 images are **AI-generated illustrative concepts** with hydro-dipped patterns constrained to the AC unit's exterior casing. They are not real client installations.

---

## 6. Known Limitations & Expected Behavior

- **Static client-side only:** No server persistence, CMS, user accounts, or automated message sending.
- **File uploads in WhatsApp / `mailto:`:** Local file selections are validated and listed by name only; they cannot be attached automatically via URL schemes.
- **Repeated illustrative images:** `walnut-macro.jpg`, `marble-macro.jpg`, and `boutique-hotel.jpg` are reused across Approach/Gallery/Portfolio because no new photography was substituted in this refinement pass.
- **External font loading:** `Cormorant Garamond` and `Manrope` load from Google Fonts when online; offline viewing uses system serif/sans-serif fallbacks automatically.
- **Illustrative imagery & placeholders:** Contact values remain empty/placeholder in `config.js`, and testimonials remain unpopulated until approved real entries are added.

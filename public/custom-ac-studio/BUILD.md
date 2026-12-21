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

1. **Sticky Header & Mobile Drawer** — Clean single-row header containing wordmark, primary navigation links, primary *Request a Quote* CTA, and accessible full-screen mobile navigation drawer.
2. **Hero (`#top`)** — Full-bleed Japandi living room concept with calibrated dark gradient scrim for readable contrast, core brand headline, supporting description, primary/secondary actions, and illustrative concept disclosure.
3. **Brand Introduction & Craftsmanship (`#approach`)** — Explanation of hydro-dipping / water-transfer printing strictly on removable exterior casing panels, paired with two macro corner-wrap studies.
4. **Before / After Transformation (`#transformation`)** — Interactive comparison slider comparing a matched plain-white AC room against a dark walnut hydro-dipped AC casing concept in the exact same room framing.
5. **Finish Library & Selector (`#finishes`)** — Interactive 6-finish selector (Natural Oak, Dark Walnut, White Calacatta Marble, Nero Black Marble, Honed Travertine Stone, Abstract Bronze Ink) updating preview photography, series metadata, sheen direction, interior pairings, typical settings, and a pre-filling *Enquire About...* shortcut.
6. **Visual Archive / Gallery (`#gallery`)** — Asymmetric editorial gallery grid linked to an accessible modal lightbox viewer.
7. **Concept Portfolio (`#portfolio`)** — Filterable showcase across `All`, `Homes`, `Hospitality`, `Offices`, and `Commercial` typologies, with every entry clearly marked as a sample concept.
8. **Five-Step Process (`#process`)** — Structured dark-surface workflow (`01. Enquiry`, `02. Consultation`, `03. Finish Selection`, `04. Customization`, `05. Handover or Coordination`) reading editable handover and warranty wording from `config.js`.
9. **Audiences, Benefits & Testimonial-Ready Block (`#clients`)** — Dedicated sections for Homeowners, Interior Designers, Hotels & Hospitality, Architects, Property Developers, and Businesses; four practical hydro-dipping benefits; and a testimonial container that renders cleanly from `config.testimonials` or stays an honest empty-state notice when no approved quotes are configured.
10. **FAQ Accordion (`#faq`)** — Seven practical baseline Q&As using smooth height transitions and ARIA disclosure attributes.
11. **Quote Enquiry Form (`#quote`)** — Multi-field brief form with client-side validation, optional image upload checks, review/confirmation screen, manual email/WhatsApp preparation, and clipboard copy fallback.
12. **Footer & Back-to-Top** — Minimal editorial footer hydrated with optional contact/social links from `config.js`, plus a floating back-to-top button revealed after scrolling past 520px.

---

## 3. Interactive Behaviors (`script.js`)

| Feature | Behavior & Accessibility |
| --- | --- |
| **Sticky Header & Scroll Spy** | Adds `.is-scrolled` past 40px scroll offset and tracks the active section link via `IntersectionObserver`. |
| **Mobile Navigation** | Full-screen overlay drawer with `aria-expanded`, `aria-hidden`, body scroll lock, Escape-key close, and focus restoration. |
| **Scroll Reveals** | Gentle opacity/translate entrance triggered by `IntersectionObserver`. Instantly disabled when `prefers-reduced-motion: reduce` is active or `IntersectionObserver` is unavailable. |
| **Before / After Slider** | Supports native `<input type="range">` keyboard scrubbing (`ArrowLeft`/`ArrowRight`), direct touch/pointer dragging (`touch-action: pan-y`), and quick preset buttons (`View Before`, `Split 50/50`, `View After`). |
| **Finish Selector** | Keyboard-navigable `role="tablist"` (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End`). Clicking any finish smoothly swaps preview photo, specs, description, and links straight to the form with that finish pre-selected. |
| **Gallery Lightbox** | Modal viewer (`role="dialog"`, `aria-modal="true"`) with slide counter, Previous/Next buttons, backdrop click to close, `Escape` / `ArrowLeft` / `ArrowRight` keyboard controls, and focus restoration to the triggering card. |
| **Portfolio Filters** | Button group toggling `aria-pressed` and filtering cards via the `hidden` attribute. |
| **FAQ Accordion** | Single-open disclosure pattern with `aria-expanded`/`aria-controls` and dynamic resize recalculation. |
| **Back to Top** | Appears past 520px scroll offset; respects `prefers-reduced-motion`. |

---

## 4. Enquiry Form Validation & Preparation Behavior

- **Required text/select fields:** Full name (min 2 chars), email (basic RFC-style pattern), phone (7–16 numeric digits), customer type, project location, AC type, integer unit quantity (1–500), preferred finish, intended environment, and project description (min 10 chars).
- **Optional fields:** AC brand/model, tone/sheen design preferences, AC unit photos, and interior/reference images.
- **File validation:** Accepts `image/jpeg`, `image/png`, and `image/webp`. Defaults to maximum **4 files per input** and **5 MB per file** (configurable in `config.js` under `serviceNotes`). Displays selected filenames and sizes before submission.
- **No automatic backend delivery:** Submitting valid inputs switches from `<form>` to the `#review-panel` summary view. No `fetch()` calls, database writes, or third-party form endpoints are used.
- **Channel links:**
  - `mailto:` URL prepared with encoded subject and plain-text body only when `config.email` is non-empty.
  - `https://wa.me/<digits>?text=...` URL prepared only when `config.whatsappNumber` contains at least 7 digits.
  - If either contact field is blank in `config.js`, a visible setup alert instructs the owner what to fill in and keeps **Copy Summary** available.
  - Selected photo filenames are listed in the summary text with an explicit reminder that users must attach the actual files manually inside Email or WhatsApp.

---

## 5. Asset Organization (`assets/images/`)

All imagery is stored locally using relative paths so the site works directly from the filesystem (`file://`):

- `hero/` — `hero-japandi-living.jpg` (16:9 hero interior)
- `transformations/` — `before-white-ac.jpg` & matched edited `after-walnut-ac.jpg` (16:9 slider pair)
- `finishes/` — `natural-oak.jpg`, `dark-walnut.jpg`, `white-marble.jpg`, `black-marble.jpg`, `travertine-stone.jpg`, `artistic-abstract.jpg` (4:3 product concepts)
- `interiors/` — `luxury-bedroom.jpg`, `boutique-hotel.jpg`, `executive-office.jpg`, `commercial-spa.jpg` (4:3 portfolio concepts)
- `craftsmanship/` — `walnut-macro.jpg`, `marble-macro.jpg` (4:3 close-up wrap details)
- `gallery/` — `dining-gallery.jpg` (4:3 dining showroom concept)

All 16 images are **AI-generated illustrative concepts** with hydro-dipped patterns constrained to the AC unit's exterior casing. They are not real client installations.

---

## 6. Known Limitations & Expected Behavior

- **Static client-side only:** No server persistence, CMS, user accounts, or automated email sending.
- **File uploads in `mailto:` / WhatsApp:** Local file selections are validated and listed by name only; they cannot be transmitted automatically through URL schemes.
- **External font loading:** `Cormorant Garamond` and `Manrope` load from Google Fonts when online; offline viewing uses system serif/sans-serif fallbacks automatically.
- **No automated test suite:** Per project delivery requirements, no dependencies were installed and no automated tests, browser test runners, or deployments were executed. Manual inspection across desktop and mobile browsers is expected after editing `config.js`.
- **Illustrative imagery & placeholders:** Contact values remain empty/placeholder in `config.js`, and testimonials remain unpopulated until approved real entries are added.

# Custom AC Studio

> *"We don't just customize air conditioners. We make them belong in your space."*

A Warm Luxury / Japandi portfolio and quotation-enquiry website for a business that customizes air-conditioner exterior casings using precision hydro-dipping (water-transfer printing).

This repository holds the **independent, zero-dependency standalone website** inside [`public/custom-ac-studio/`](public/custom-ac-studio/) alongside an optional minimal preview shell used solely for displaying the site inside a Vite/React preview environment.

---

## Standalone Deliverable vs. Preview Wrapper

- **Authoritative Standalone Website (`public/custom-ac-studio/`):** Pure **HTML5, CSS3, and vanilla JavaScript** — zero frameworks, zero libraries, zero build tools, zero backend, and zero package installation required. Open `public/custom-ac-studio/index.html` directly in any browser.
- **Optional Preview Shell (`src/`, root `index.html`, `package.json`, `vite.config.ts`):** Minimal wrapper that renders the standalone site inside an `<iframe>` and provides direct **Download ZIP** / **Open Standalone** actions. None of these wrapper files are part of the standalone website package.
- **Standalone Guide:** See [`public/custom-ac-studio/README.md`](public/custom-ac-studio/README.md) and [`public/custom-ac-studio/BUILD.md`](public/custom-ac-studio/BUILD.md) for deployment, configuration, and technical notes specific to the standalone site.

---

## Key Features

- **Editorial Warm Luxury + Japandi Aesthetic:** Ivory (`#F4F0E8`), Warm Sand (`#D5C4AC`), Walnut (`#795B43`), Espresso (`#292622`), and Muted Bronze (`#A58B68`) palette paired with `Cormorant Garamond` headings and `Manrope` body text (with local serif/sans-serif offline fallbacks).
- **Sticky Navigation & Accessible Mobile Drawer:** Single-row desktop header with accurate scroll-spy (clears active underlines on unlinked sections) and full-screen mobile drawer with keyboard focus trapping, `Escape` closing, and focus restoration.
- **Cinematic Hero (`#top`):** Full-viewport (`100svh`) composition framing the oak hydro-dipped AC casing clearly above the headline on both desktop and mobile viewports.
- **Brand Introduction & Craftsmanship (`#approach`):** Hydro-dipping explanation emphasizing exterior casings only, paired with stacked `4:3` macro corner-wrap studies.
- **Interactive Before / After Slider (`#transformation`):** Pixel-aligned white-to-walnut comparison slider with touch dragging, keyboard arrow scrubbing, edge-fading badges, and quick preset buttons.
- **Finish Library & Selector (`#finishes`):** Six curated sample concepts (*Natural Oak*, *Dark Walnut*, *White Calacatta Marble*, *Nero Black Marble*, *Honed Travertine Stone*, *Abstract Bronze Ink*) with zoomed casing swatches, metadata updates, keyboard tab navigation, and a pre-filled quote jump link. (Curated selector only — not a live 3D configurator.)
- **Gallery & Accessible Lightbox (`#gallery`):** Uniform `3×2` desktop (`4:3`) grid opening a modal lightbox with keyboard focus trapping, `Escape` closing, `ArrowLeft` / `ArrowRight` navigation, touchscreen swipe gestures, polite screen-reader slide counter updates, blurred backdrop, and focus restoration.
- **Filterable Concept Portfolio (`#portfolio`):** Typology filters (*All*, *Homes*, *Hospitality*, *Offices*, *Commercial*) on one desktop row, switching smoothly to a balanced horizontal feature layout for single results. All entries are clearly marked as illustrative sample concepts.
- **Five-Step Process, Audiences & Benefits (`#process`, `#clients`):** Balanced workflow from *Enquiry* to *Handover*, audience coverage for homeowners, interior designers, hotels/hospitality, architects, property developers, and businesses, plus a testimonial-ready layout with zero invented quotes.
- **FAQ Accordion (`#faq`):** Seven practical baseline Q&As using accessible disclosure controls.
- **Validated Quotation Workflow (`#quote`):**
  - Captures contact info, customer type, location, AC brand/model (optional), AC type, unit quantity, preferred finish, intended environment, design preferences, project description, and optional AC/interior reference photos (JPG/PNG/WebP, max 4 files / 5 MB each).
  - Step 2 **Review / Confirmation screen** displays all entered details before sending.
  - **WhatsApp** is the **primary** enquiry channel (`https://wa.me/...`); **Email** (`mailto:`) is the **secondary** alternative; **Copy Summary** provides a clipboard fallback.
  - **Edit Details** returns to the original form while preserving every entered field and selected file without clearing inputs.
- **Smart Back-to-Top & Motion Support:** High-contrast button that hides during downward scrolling on mobile to avoid covering text, and full `prefers-reduced-motion` compliance.

---

## Technologies Used

| Layer | Technology |
| --- | --- |
| Standalone Website | HTML5, CSS3 (Custom Properties, Grid, Flexbox), Vanilla ES6+ JavaScript |
| Optional Preview Wrapper | React, TypeScript, Vite, Tailwind CSS (not included inside standalone package) |
| Configuration | Editable plain JavaScript (`public/custom-ac-studio/config.js`) |
| External Fonts (Optional) | Google Fonts (`Cormorant Garamond`, `Manrope`) with local offline fallbacks |

---

## Repository Structure

```text
.
├── README.md                            # Repository overview (this file)
├── Custom_AC_Studio_Website.zip         # Standalone website archive only
├── Custom_AC_Studio_Repository.zip      # Full repository archive (excl. node_modules & nested ZIPs)
├── public/
│   ├── Custom_AC_Studio_Website.zip     # Downloadable copy served by preview wrapper
│   ├── Custom_AC_Studio_Repository.zip  # Downloadable copy of full repository archive
│   └── custom-ac-studio/                # Authoritative standalone website
│       ├── index.html
│       ├── styles.css
│       ├── script.js
│       ├── config.js
│       ├── README.md                    # Standalone-specific guide
│       ├── BUILD.md                     # Standalone architecture & limits
│       └── assets/
│           └── images/
│               ├── hero/                # 1 image (16:9)
│               ├── transformations/     # 2 images (16:9 before/after pair)
│               ├── finishes/            # 6 images (4:3 product concepts)
│               ├── interiors/           # 4 images (4:3 interior concepts)
│               ├── craftsmanship/       # 2 images (4:3 macro wrap details)
│               └── gallery/             # 1 image (4:3 showroom concept)
└── src/                                 # Optional minimal React/Vite preview shell
```

---

## Quick Setup & Configuration

### 1. Run the Standalone Website
Unzip `Custom_AC_Studio_Website.zip` (or navigate directly to `public/custom-ac-studio/`) and double-click **`index.html`**. No server, build step, or dependency installation is required.

### 2. Edit Business Details (`public/custom-ac-studio/config.js`)
Replace the clearly marked placeholder/empty values before launch:
- `whatsappNumber` — **Primary enquiry channel.** Digits only with country code, no `+` or spaces (e.g., `"447700900123"`).
- `email` — **Secondary enquiry alternative.** Valid enquiry email address.
- `phone`, `location`, `serviceArea`, `businessHours`, and `socialLinks` — Displayed dynamically once populated.
- `serviceNotes` — Handover step copy, lead time, warranty note, and upload size/count limits.
- `testimonials` — Empty array `[]` by default; add verified, approved client quotes when available.

### 3. Replacing Imagery
All **16 local images** inside `public/custom-ac-studio/assets/images/` are **AI-generated illustrative concepts** depicting hydro-dipped patterns strictly on AC exterior casings (not actual client projects). Keep the same folder structure and aspect ratios (`16:9` for hero and before/after slider; `4:3` for finishes, craftsmanship, interiors, and gallery) when swapping in verified photography, and update concept captions accordingly.

---

## Honest Limitations

- **Static frontend only:** No backend server, database, or automatic enquiry storage/transmission. Enquiries are opened manually via WhatsApp, Email, or clipboard copy.
- **Photo attachments:** Browsers cannot automatically attach local image files to `https://wa.me/...` or `mailto:` URL schemes. Selected filenames are listed in the summary text and visitors are reminded to attach the files manually inside WhatsApp or Email.
- **Reused sample images:** Three illustrative assets (`walnut-macro.jpg`, `marble-macro.jpg`, `boutique-hotel.jpg`) appear in more than one section across Approach, Gallery, and Portfolio to stay strictly within the 16 curated assets.
- **Unconfigured contact defaults:** `whatsappNumber`, `email`, `phone`, social links, and `testimonials` are intentionally blank/placeholder until you supply real business details.
- **No automated test claims:** This project contains no automated test infrastructure and has not been deployed. Inspect `public/custom-ac-studio/index.html` manually across your target desktop and mobile browsers after editing `config.js`.

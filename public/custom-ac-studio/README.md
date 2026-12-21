# Custom AC Studio — Standalone Portfolio Website

A standalone static portfolio and quotation-enquiry website for a studio specializing in custom hydro-dipped air conditioner exterior casings.

Built exclusively with **HTML5, CSS3, and vanilla JavaScript** — zero frameworks, zero libraries, zero build tools, zero backend, and zero dependency installation.

---

## Quick Start

1. Unzip `Custom_AC_Studio_Website.zip` (or open the project folder directly).
2. Double-click **`index.html`** to open it in any modern web browser.
3. No local server, terminal commands, or package manager is required.

> **Offline fonts note:** The stylesheet requests Google Fonts (`Cormorant Garamond` and `Manrope`) when an internet connection is available, and falls back gracefully to refined local serif and sans-serif fonts when viewed offline.

---

## Project File Structure

```text
Custom_AC_Studio_Website/
├── index.html                  # Semantic single-page HTML5 markup
├── styles.css                  # Complete CSS3 design system & responsive layouts
├── script.js                   # Vanilla JS interactivity, focus traps & enquiry validation
├── config.js                   # Editable business details, contacts & service notes
├── README.md                   # This guide
├── BUILD.md                    # Technical architecture & limitation notes
└── assets/
    └── images/
        ├── hero/
        │   └── hero-japandi-living.jpg
        ├── transformations/
        │   ├── before-white-ac.jpg
        │   └── after-walnut-ac.jpg
        ├── finishes/
        │   ├── natural-oak.jpg
        │   ├── dark-walnut.jpg
        │   ├── white-marble.jpg
        │   ├── black-marble.jpg
        │   ├── travertine-stone.jpg
        │   └── artistic-abstract.jpg
        ├── interiors/
        │   ├── luxury-bedroom.jpg
        │   ├── boutique-hotel.jpg
        │   ├── executive-office.jpg
        │   └── commercial-spa.jpg
        ├── craftsmanship/
        │   ├── walnut-macro.jpg
        │   └── marble-macro.jpg
        └── gallery/
            └── dining-gallery.jpg
```

---

## Editing Business Details (`config.js`)

Open **`config.js`** in any plain-text editor. All brand and contact fields are clearly commented and default to safe placeholder or empty values:

- **`businessName`** — Displayed in the browser tab, header wordmark, mobile drawer, and footer.
- **`tagline`** & **`coreMessage`** — Hero eyebrow label and footer brand statement.
- **`whatsappNumber`** — **Primary enquiry channel.** Digits only including country code, with no `+`, spaces, or dashes (example: `"447700900123"`). Leave blank (`""`) until ready.
- **`email`** — **Secondary enquiry alternative.** Your quotation email address (example: `"enquiries@yourdomain.com"`).
- **`phone`** — Optional display phone number (example: `"+1 555 000 0000"`).
- **`location`**, **`serviceArea`**, **`businessHours`** — Displayed in the quotation sidebar, mobile drawer, and footer.
- **`socialLinks`** — Optional URLs (`instagram`, `pinterest`, `linkedin`, `behance`). Leave any value blank (`""`) to hide it from the footer.
- **`serviceNotes`** — Editable handover wording, lead-time note, warranty reminder, and file-upload validation limits.
- **`testimonials`** — Defaults to an empty array `[]`. When empty, the page displays an honest placeholder noting that the section is reserved for verified client stories. Add approved client objects using the example comment in `config.js` to populate real testimonials.

Save `config.js` and refresh `index.html` in your browser to apply edits.

---

## Configuring WhatsApp (Primary) & Email (Secondary) Links

This website is a **static frontend** with no backend server, database, or email relay.

When a visitor submits the enquiry form:
1. Client-side JavaScript validates required fields, email format, phone digit count, quantity, and any selected reference image types/sizes.
2. A **Review / Confirmation step** displays all entered details cleanly before anything happens.
3. From that review panel:
   - **Prepare WhatsApp Enquiry (Primary)** opens a pre-filled `https://wa.me/...` chat to `config.whatsappNumber`. (Hidden automatically while `config.whatsappNumber` is empty.)
   - **Prepare Email Enquiry (Secondary)** opens a pre-filled `mailto:` draft to `config.email`. (Hidden automatically while `config.email` is empty.)
   - **Copy Summary** copies the structured enquiry brief to the clipboard as a reliable fallback.
4. **Photo attachments:** Browsers cannot automatically attach local image files to WhatsApp or `mailto:` deep links. The review step reminds visitors to attach selected photos manually inside WhatsApp or their email client.

---

## Replacing Sample Concept Images

The 16 bundled images under `assets/images/` are **AI-generated illustrative concept visuals** created solely to demonstrate visual direction and casing finish ideas (with patterns depicted strictly on the AC exterior casing).

To replace them with your own real photography:
1. Keep the same folder structure, filenames, and aspect ratios — **or** update the matching `src` paths in `index.html` and the `FINISHES` / `GALLERY_ITEMS` arrays inside `script.js`:
   - Hero & Before/After slider: **`16:9`** landscape
   - Finishes, Interiors, Craftsmanship & Gallery: **`4:3`** landscape (matching the uniform gallery grid and stacked macro frames)
2. Update or remove the illustrative concept captions in `index.html`, `script.js`, and `config.js` once you replace sample images with verified client work.

---

## Design Tokens

Color palette and typography live in `:root` at the top of `styles.css`:

- Ivory: `#F4F0E8`
- Warm Sand: `#D5C4AC`
- Walnut: `#795B43`
- Espresso: `#292622`
- Muted Bronze: `#A58B68`
- Headings: `Cormorant Garamond` (fallback serif stack)
- Body: `Manrope` (fallback sans-serif stack)

---

## Honest Notes & Limitations

- Enquiries are never transmitted to or stored on a server automatically.
- No live 3D AC customization tool is included; the Finish Library is a curated image/description selector.
- Sample imagery, portfolio typologies, and contact placeholders must be replaced with real business details and photography before commercial launch.
- Inspect the site manually across your target desktop and mobile browsers after configuring `config.js`.

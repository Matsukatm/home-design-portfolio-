/**
 * Custom AC Studio — Vanilla JavaScript Interactions
 * ----------------------------------------------------------------------------
 * Zero dependencies. Handles:
 *  - Config hydration from window.STUDIO_CONFIG (config.js)
 *  - Sticky header state & accurate section scroll-spy
 *  - Accessible mobile navigation drawer with keyboard focus trap & Escape close
 *  - Subtle IntersectionObserver scroll reveals (respects prefers-reduced-motion)
 *  - Touch & keyboard-friendly before/after comparison slider with edge label fading
 *  - Finish selector updating preview image, specs & quote shortcut
 *  - Gallery lightbox modal with keyboard focus trap, arrows & focus restoration
 *  - Filterable concept portfolio with balanced single-result layout
 *  - FAQ accordion
 *  - Testimonial-ready renderer (zero invented testimonials)
 *  - Quote enquiry form validation, file checks, review/confirmation step,
 *    WhatsApp (primary) and email (secondary) enquiry preparation
 *  - Smart back-to-top control (avoids persistent overlap on mobile downward scroll)
 */

(function () {
  "use strict";

  const config = window.STUDIO_CONFIG || {};

  /* ------------------------------------------------------------------------
     1. Data Definitions (Illustrative Concepts)
     ------------------------------------------------------------------------ */
  const FINISHES = [
    {
      id: "natural-oak",
      code: "01",
      name: "Natural Oak",
      family: "Timber Series",
      image: "assets/images/finishes/natural-oak.jpg",
      alt: "Illustrative concept of a wall-mounted air conditioner exterior casing finished in natural pale oak wood grain",
      swatchPosition: "50% 48%",
      swatchSize: "260%",
      sheen: "Matte to low satin",
      pairing: "Ivory plaster, pale oak, oatmeal linen",
      spaces: "Living rooms, calm bedrooms, studios",
      description:
        "A calm, pale European oak grain formulated to sit quietly beside light timber flooring, raw linen drapery, and warm ivory limewash walls. Ideal where minimal visual contrast is preferred."
    },
    {
      id: "dark-walnut",
      code: "02",
      name: "Dark Walnut",
      family: "Timber Series",
      image: "assets/images/finishes/dark-walnut.jpg",
      alt: "Illustrative concept of a wall-mounted air conditioner exterior casing finished in rich dark walnut wood grain",
      swatchPosition: "50% 47%",
      swatchSize: "260%",
      sheen: "Satin clearcoat",
      pairing: "Warm sand walls, walnut millwork, bronze",
      spaces: "Hospitality suites, lounges, dining rooms",
      description:
        "Deep espresso-brown wood grain with subtle cathedral figure. Creates intentional harmony alongside dark joinery, credenzas, slatted timber doors, and warm ambient lighting."
    },
    {
      id: "white-marble",
      code: "03",
      name: "White Calacatta Marble",
      family: "Stone Series",
      image: "assets/images/finishes/white-marble.jpg",
      alt: "Illustrative concept of a wall-mounted air conditioner exterior casing finished in white Calacatta marble pattern",
      swatchPosition: "50% 49%",
      swatchSize: "250%",
      sheen: "Soft satin",
      pairing: "Sand limewash, brass fixtures, pale stone",
      spaces: "Bright residences, boutiques, dressing rooms",
      description:
        "Soft ivory stone ground streaked with delicate warm-grey and muted bronze veining. Keeps a room airy while elevating the unit far beyond ordinary plain white plastic."
    },
    {
      id: "black-marble",
      code: "04",
      name: "Nero Black Marble",
      family: "Stone Series",
      image: "assets/images/finishes/black-marble.jpg",
      alt: "Illustrative concept of a wall-mounted air conditioner exterior casing finished in Nero black marble pattern",
      swatchPosition: "50% 47%",
      swatchSize: "250%",
      sheen: "Satin clearcoat",
      pairing: "Espresso oak, travertine, brushed brass",
      spaces: "Executive offices, libraries, moody suites",
      description:
        "Deep charcoal-black stone patterning softened by fine cream and bronze mineral veins. Anchors architectural walls and pairs naturally with dark desks, stone hearths, and warm metals."
    },
    {
      id: "travertine-stone",
      code: "05",
      name: "Honed Travertine Stone",
      family: "Stone Series",
      image: "assets/images/finishes/travertine-stone.jpg",
      alt: "Illustrative concept of a wall-mounted air conditioner exterior casing finished in honed warm travertine limestone pattern",
      swatchPosition: "50% 49%",
      swatchSize: "260%",
      sheen: "Low matte",
      pairing: "Limewash plaster, travertine, olive wood",
      spaces: "Wellness lounges, spas, minimalist homes",
      description:
        "Horizontal sedimentary layers in muted sand, biscuit, and soft taupe. Engineered to dissolve quietly into warm monochrome interiors inspired by natural limestone architecture."
    },
    {
      id: "artistic-abstract",
      code: "06",
      name: "Abstract Bronze Ink",
      family: "Artistic Series",
      image: "assets/images/finishes/artistic-abstract.jpg",
      alt: "Illustrative concept of a wall-mounted air conditioner exterior casing finished in artistic abstract bronze, sand, and espresso ink swirls",
      swatchPosition: "50% 49%",
      swatchSize: "250%",
      sheen: "Satin clearcoat",
      pairing: "Plain ivory walls, rattan, ceramic stoneware",
      spaces: "Design galleries, cafés, feature living spaces",
      description:
        "An expressive yet restrained wash of warm bronze, sand, taupe, and espresso ink currents—turning the wall-mounted casing into a deliberate tonal accent on plain plaster walls."
    }
  ];

  const GALLERY_ITEMS = [
    {
      src: "assets/images/gallery/dining-gallery.jpg",
      title: "Dining Gallery & Café Concept",
      description: "Illustrative concept: Abstract Bronze Ink casing mounted against a plain sunlit ivory wall in a contemporary dining showroom."
    },
    {
      src: "assets/images/craftsmanship/walnut-macro.jpg",
      title: "Dark Walnut Corner Detail",
      description: "Illustrative macro study showing how hydro-dipped wood grain wraps seamlessly around rounded casing corners and panel seams."
    },
    {
      src: "assets/images/craftsmanship/marble-macro.jpg",
      title: "Calacatta Marble Seam Precision",
      description: "Illustrative macro study highlighting low-sheen protective clearcoat reflection along a water-transfer wrapped casing edge."
    },
    {
      src: "assets/images/finishes/black-marble.jpg",
      title: "Nero Black Marble Study",
      description: "Illustrative product concept showcasing deep charcoal-black marble veining strictly on the AC exterior casing."
    },
    {
      src: "assets/images/finishes/travertine-stone.jpg",
      title: "Honed Travertine Study",
      description: "Illustrative product concept pairing horizontal limestone patterning with smooth matte warm ivory plaster."
    },
    {
      src: "assets/images/interiors/boutique-hotel.jpg",
      title: "Evening Hospitality Lounge",
      description: "Illustrative hospitality concept showing a dark walnut hydro-dipped AC casing matched to slatted suite joinery."
    }
  ];

  /* ------------------------------------------------------------------------
     2. Utility & Focus-Trap Helpers
     ------------------------------------------------------------------------ */
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function isSafeText(val) {
    return typeof val === "string" && val.trim().length > 0;
  }

  function sanitizePhoneDigits(raw) {
    return String(raw || "").replace(/\D+/g, "");
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /**
   * Keeps Tab / Shift+Tab navigation trapped inside an open modal or drawer.
   */
  function trapFocus(container, event) {
    if (event.key !== "Tab") return;
    const selectors = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      "[tabindex]:not([tabindex='-1'])"
    ].join(",");

    const focusable = Array.from(container.querySelectorAll(selectors)).filter((el) => {
      return el.offsetParent !== null && !el.hasAttribute("hidden");
    });

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === first || !container.contains(document.activeElement)) {
        event.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !container.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     3. Hydrate Editable Brand & Contact Details from config.js
     ------------------------------------------------------------------------ */
  function hydrateConfig() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      const val = getNestedValue(config, key);
      if (isSafeText(val)) {
        el.textContent = val;
      }
    });

    if (isSafeText(config.businessName)) {
      document.title = `${config.businessName} — Hydro-Dipped Air Conditioner Casings`;
    }

    const waEl = document.getElementById("display-whatsapp");
    const emailEl = document.getElementById("display-email");
    const phoneEl = document.getElementById("display-phone");

    const waDigits = sanitizePhoneDigits(config.whatsappNumber);
    if (waEl && waDigits.length >= 7) {
      const link = document.createElement("a");
      link.href = `https://wa.me/${waDigits}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `+${waDigits}`;
      link.style.textDecoration = "underline";
      waEl.textContent = "";
      waEl.appendChild(link);
    }

    if (emailEl && isSafeText(config.email)) {
      const link = document.createElement("a");
      link.href = `mailto:${config.email.trim()}`;
      link.textContent = config.email.trim();
      link.style.textDecoration = "underline";
      emailEl.textContent = "";
      emailEl.appendChild(link);
    }

    if (phoneEl && isSafeText(config.phone)) {
      const link = document.createElement("a");
      link.href = `tel:${config.phone.replace(/[^\d+]/g, "")}`;
      link.textContent = config.phone.trim();
      link.style.textDecoration = "underline";
      phoneEl.textContent = "";
      phoneEl.appendChild(link);
    }

    // Footer optional contact & social links (WhatsApp listed first)
    const footerList = document.getElementById("footer-contact-links");
    if (footerList) {
      if (waDigits.length >= 7) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `https://wa.me/${waDigits}`;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = `WhatsApp: +${waDigits}`;
        li.appendChild(a);
        footerList.appendChild(li);
      }
      if (isSafeText(config.email)) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `mailto:${config.email.trim()}`;
        a.textContent = config.email.trim();
        li.appendChild(a);
        footerList.appendChild(li);
      }
      if (isSafeText(config.phone)) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `tel:${config.phone.replace(/[^\d+]/g, "")}`;
        a.textContent = config.phone.trim();
        li.appendChild(a);
        footerList.appendChild(li);
      }
      const socials = config.socialLinks || {};
      const socialLabels = {
        instagram: "Instagram",
        pinterest: "Pinterest",
        linkedin: "LinkedIn",
        behance: "Behance"
      };
      Object.keys(socialLabels).forEach((key) => {
        const url = socials[key];
        if (isSafeText(url) && /^https?:\/\//i.test(url.trim())) {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = url.trim();
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = socialLabels[key];
          li.appendChild(a);
          footerList.appendChild(li);
        }
      });
    }

    renderTestimonials();
  }

  function renderTestimonials() {
    const container = document.getElementById("testimonials-container");
    if (!container || !Array.isArray(config.testimonials) || config.testimonials.length === 0) {
      return;
    }

    const wrapper = document.createElement("div");
    const heading = document.createElement("div");
    heading.style.marginBottom = "1.75rem";
    heading.innerHTML = `<span class="section-kicker">Client Reflections</span><h3 style="font-size: clamp(1.85rem, 3vw, 2.4rem);">Words from finished spaces.</h3>`;

    const list = document.createElement("div");
    list.className = "testimonials-list";

    config.testimonials.forEach((item) => {
      if (!item || !isSafeText(item.quote) || !isSafeText(item.author)) return;
      const card = document.createElement("blockquote");
      card.className = "testimonial-card";

      const quote = document.createElement("p");
      quote.className = "testimonial-quote";
      quote.textContent = `"${item.quote.trim()}"`;

      const cite = document.createElement("footer");
      cite.className = "testimonial-author";
      const metaParts = [item.author.trim()];
      if (isSafeText(item.role)) metaParts.push(item.role.trim());
      if (isSafeText(item.projectContext)) metaParts.push(item.projectContext.trim());
      cite.textContent = metaParts.join(" · ");

      card.appendChild(quote);
      card.appendChild(cite);
      list.appendChild(card);
    });

    if (list.children.length > 0) {
      wrapper.appendChild(heading);
      wrapper.appendChild(list);
      container.innerHTML = "";
      container.appendChild(wrapper);
    }
  }

  /* ------------------------------------------------------------------------
     4. Sticky Header, Scroll Spy, Smart Back-to-Top & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigationAndScroll() {
    const header = document.getElementById("site-header");
    const backToTop = document.getElementById("back-to-top");
    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    const navHrefSet = new Set(navLinks.map((l) => l.getAttribute("href")));
    const allSections = Array.from(document.querySelectorAll("main > section[id]"));
    let lastScrollY = window.scrollY || 0;

    function updateScrollUI() {
      const y = window.scrollY || window.pageYOffset;
      const scrollingUp = y < lastScrollY;
      const nearBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 420;
      const isMobile = window.innerWidth < 768;

      if (header) {
        header.classList.toggle("is-scrolled", y > 40);
      }

      if (backToTop) {
        // On mobile, show only while scrolling upward or near footer so it never covers body copy
        const shouldShow = y > 480 && (!isMobile || scrollingUp || nearBottom);
        backToTop.classList.toggle("is-visible", shouldShow);
      }

      // Accurate scroll-spy that clears stale underlines on unlinked sections (#gallery, #clients, #quote)
      let activeId = "";
      const probeY = y + Math.min(window.innerHeight * 0.32, 260);
      for (const sec of allSections) {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        if (probeY >= top && probeY < bottom) {
          activeId = `#${sec.id}`;
          break;
        }
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        const isActive = navHrefSet.has(activeId) && href === activeId;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });

      lastScrollY = Math.max(0, y);
    }

    updateScrollUI();
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    window.addEventListener("resize", updateScrollUI, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      });
    }

    // Mobile drawer with keyboard focus trap & focus restoration
    const menuToggle = document.getElementById("menu-toggle");
    const menuClose = document.getElementById("menu-close");
    const mobileNav = document.getElementById("mobile-nav");
    let lastFocusedBeforeMenu = null;

    function openMenu() {
      if (!mobileNav || !menuToggle) return;
      lastFocusedBeforeMenu = document.activeElement;
      mobileNav.classList.add("is-open");
      mobileNav.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (menuClose) menuClose.focus();
    }

    function closeMenu(restoreFocus = true) {
      if (!mobileNav || !menuToggle) return;
      mobileNav.classList.remove("is-open");
      mobileNav.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (restoreFocus && lastFocusedBeforeMenu && typeof lastFocusedBeforeMenu.focus === "function") {
        lastFocusedBeforeMenu.focus();
      }
    }

    if (menuToggle) menuToggle.addEventListener("click", openMenu);
    if (menuClose) menuClose.addEventListener("click", () => closeMenu(true));
    if (mobileNav) {
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => closeMenu(false));
      });
      document.addEventListener("keydown", (event) => {
        if (!mobileNav.classList.contains("is-open")) return;
        if (event.key === "Escape") {
          event.preventDefault();
          closeMenu(true);
        } else {
          trapFocus(mobileNav, event);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Subtle Scroll Reveals
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (elements.length === 0) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Before / After Interactive Comparison Slider
     ------------------------------------------------------------------------ */
  function initComparisonSlider() {
    const frame = document.getElementById("compare-frame");
    const range = document.getElementById("compare-range");
    const beforeLabel = document.getElementById("compare-label-before");
    const afterLabel = document.getElementById("compare-label-after");
    const chips = Array.from(document.querySelectorAll("[data-compare-set]"));
    if (!frame || !range) return;

    function setPosition(value) {
      const clamped = Math.max(0, Math.min(100, Number(value)));
      frame.style.setProperty("--position", `${clamped}%`);
      range.value = String(clamped);

      // Fade labels near extremes so divider never cuts through badge text
      if (beforeLabel) beforeLabel.classList.toggle("is-faded", clamped < 14);
      if (afterLabel) afterLabel.classList.toggle("is-faded", clamped > 86);

      chips.forEach((chip) => {
        const target = Number(chip.getAttribute("data-compare-set"));
        chip.classList.toggle("is-active", Math.abs(target - clamped) <= 4);
      });
    }

    setPosition(range.value);
    range.addEventListener("input", () => setPosition(range.value));
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        setPosition(chip.getAttribute("data-compare-set"));
      });
    });

    let isDragging = false;
    function updateFromPointer(clientX) {
      const rect = frame.getBoundingClientRect();
      if (rect.width <= 0) return;
      const percent = ((clientX - rect.left) / rect.width) * 100;
      setPosition(Math.round(percent));
    }

    frame.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      updateFromPointer(e.clientX);
    });
    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      updateFromPointer(e.clientX);
    });
    window.addEventListener("pointerup", () => {
      isDragging = false;
    });
    window.addEventListener("pointercancel", () => {
      isDragging = false;
    });
  }

  /* ------------------------------------------------------------------------
     7. Finish Collection / Interactive Selector
     ------------------------------------------------------------------------ */
  function initFinishSelector() {
    const listEl = document.getElementById("finish-selector-list");
    const previewImg = document.getElementById("finish-preview-img");
    const titleEl = document.getElementById("finish-preview-title");
    const familyEl = document.getElementById("finish-preview-family");
    const descEl = document.getElementById("finish-preview-description");
    const sheenEl = document.getElementById("finish-preview-sheen");
    const pairingEl = document.getElementById("finish-preview-pairing");
    const spacesEl = document.getElementById("finish-preview-spaces");
    const ctaEl = document.getElementById("finish-quote-cta");
    const formFinishSelect = document.getElementById("preferredFinish");

    if (!listEl || !previewImg) return;

    let activeId = FINISHES[0].id;
    let swapTimer = null;

    function selectFinish(finishId) {
      const finish = FINISHES.find((f) => f.id === finishId);
      if (!finish) return;
      activeId = finish.id;

      listEl.querySelectorAll(".finish-option").forEach((btn) => {
        const isActive = btn.getAttribute("data-finish-id") === activeId;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
        btn.setAttribute("tabindex", isActive ? "0" : "-1");
      });

      if (swapTimer) window.clearTimeout(swapTimer);
      previewImg.classList.add("is-switching");
      swapTimer = window.setTimeout(() => {
        previewImg.src = finish.image;
        previewImg.alt = finish.alt;
        previewImg.classList.remove("is-switching");
      }, 110);

      if (titleEl) titleEl.textContent = finish.name;
      if (familyEl) familyEl.textContent = `${finish.family} · Sample Concept ${finish.code}`;
      if (descEl) descEl.textContent = finish.description;
      if (sheenEl) sheenEl.textContent = finish.sheen;
      if (pairingEl) pairingEl.textContent = finish.pairing;
      if (spacesEl) spacesEl.textContent = finish.spaces;
      if (ctaEl) {
        ctaEl.textContent = `Enquire About ${finish.name}`;
        ctaEl.setAttribute("data-selected-finish", finish.name);
      }
    }

    FINISHES.forEach((finish, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `finish-option${index === 0 ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-finish-id", finish.id);
      btn.setAttribute("aria-selected", index === 0 ? "true" : "false");
      btn.setAttribute("tabindex", index === 0 ? "0" : "-1");

      btn.innerHTML = `
        <span class="finish-swatch" style="background-image: url('${finish.image}'); background-size: ${finish.swatchSize}; background-position: ${finish.swatchPosition};" aria-hidden="true"></span>
        <span>
          <span class="finish-option-name">${escapeHTML(finish.name)}</span>
          <span class="finish-option-meta">${escapeHTML(finish.family)}</span>
        </span>
        <span class="finish-option-code">${escapeHTML(finish.code)}</span>
      `;

      btn.addEventListener("click", () => selectFinish(finish.id));
      btn.addEventListener("keydown", (event) => {
        let nextIndex = index;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          nextIndex = (index + 1) % FINISHES.length;
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          nextIndex = (index - 1 + FINISHES.length) % FINISHES.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = FINISHES.length - 1;
        } else {
          return;
        }
        event.preventDefault();
        const nextFinish = FINISHES[nextIndex];
        selectFinish(nextFinish.id);
        const nextBtn = listEl.querySelector(`[data-finish-id="${nextFinish.id}"]`);
        if (nextBtn) nextBtn.focus();
      });

      listEl.appendChild(btn);
    });

    if (ctaEl && formFinishSelect) {
      ctaEl.addEventListener("click", () => {
        const chosen = ctaEl.getAttribute("data-selected-finish") || FINISHES[0].name;
        for (const opt of formFinishSelect.options) {
          if (opt.value === chosen) {
            formFinishSelect.value = chosen;
            break;
          }
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Gallery Lightbox (Focus Trap, Keyboard Navigation, Clean Close)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const titleEl = document.getElementById("lightbox-title");
    const descEl = document.getElementById("lightbox-description");
    const counterEl = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const closeBtn = document.getElementById("lightbox-close");
    const triggers = Array.from(document.querySelectorAll("[data-gallery-index]"));

    if (!lightbox || !imgEl || triggers.length === 0) return;

    let currentIndex = 0;
    let lastFocused = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let trackingTouch = false;

    if (counterEl) {
      counterEl.setAttribute("aria-live", "polite");
    }

    function showSlide(index) {
      currentIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      const item = GALLERY_ITEMS[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = `${item.title} — ${item.description}`;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.description;
      if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${GALLERY_ITEMS.length}`;
    }

    function openLightbox(index) {
      lastFocused = document.activeElement;
      showSlide(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      imgEl.removeAttribute("src");
      imgEl.alt = "";
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gallery-index")) || 0;
        openLightbox(idx);
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    // Touchscreen swipe navigation (horizontal swipes >= 45px, ignoring vertical drags)
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        if (!lightbox.classList.contains("is-open") || event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        trackingTouch = true;
      },
      { passive: true }
    );

    lightbox.addEventListener(
      "touchend",
      (event) => {
        if (!trackingTouch || !lightbox.classList.contains("is-open")) return;
        trackingTouch = false;
        const touch = event.changedTouches && event.changedTouches[0];
        if (!touch) return;
        const dx = touch.clientX - touchStartX;
        const dy = touch.clientY - touchStartY;
        if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          if (dx < 0) {
            showSlide(currentIndex + 1);
          } else {
            showSlide(currentIndex - 1);
          }
        }
      },
      { passive: true }
    );

    lightbox.addEventListener(
      "touchcancel",
      () => {
        trackingTouch = false;
      },
      { passive: true }
    );

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showSlide(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(currentIndex + 1);
      } else {
        trapFocus(lightbox, event);
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Portfolio Filters (Balanced Lone-Card Layout)
     ------------------------------------------------------------------------ */
  function initPortfolioFilters() {
    const grid = document.getElementById("portfolio-grid");
    const buttons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
    const cards = Array.from(document.querySelectorAll(".portfolio-card[data-category]"));
    if (!grid || buttons.length === 0 || cards.length === 0) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });

        let visibleCount = 0;
        cards.forEach((card) => {
          const match = filter === "all" || card.getAttribute("data-category") === filter;
          card.hidden = !match;
          if (match) visibleCount += 1;
        });

        grid.classList.toggle("is-single-result", visibleCount === 1);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll(".faq-trigger"));
    if (triggers.length === 0) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;

        triggers.forEach((other) => {
          if (other === trigger) return;
          other.setAttribute("aria-expanded", "false");
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          if (otherPanel) otherPanel.style.maxHeight = null;
        });

        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) {
          panel.style.maxHeight = expanded ? null : `${panel.scrollHeight}px`;
        }
      });
    });

    window.addEventListener("resize", () => {
      triggers.forEach((trigger) => {
        if (trigger.getAttribute("aria-expanded") === "true") {
          const panel = document.getElementById(trigger.getAttribute("aria-controls"));
          if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Quote Enquiry Form (WhatsApp Primary, Email Secondary)
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const quoteSection = document.getElementById("quote");
    const form = document.getElementById("enquiry-form");
    const statusBanner = document.getElementById("form-status-banner");
    const reviewPanel = document.getElementById("review-panel");
    const reviewHeading = document.getElementById("review-heading");
    const reviewSummary = document.getElementById("review-summary");
    const uploadReminder = document.getElementById("review-upload-reminder");
    const configMissingAlert = document.getElementById("config-missing-alert");
    const sendWhatsappBtn = document.getElementById("send-whatsapp-btn");
    const sendEmailBtn = document.getElementById("send-email-btn");
    const copyBtn = document.getElementById("copy-summary-btn");
    const copyFeedback = document.getElementById("copy-feedback");
    const editBtn = document.getElementById("edit-enquiry-btn");
    const acPhotosInput = document.getElementById("acPhotos");
    const refPhotosInput = document.getElementById("referenceImages");

    if (!form || !reviewPanel) return;

    const maxSizeMB = Number((config.serviceNotes && config.serviceNotes.maxUploadFileSizeMB) || 5);
    const maxFiles = Number((config.serviceNotes && config.serviceNotes.maxUploadFilesPerField) || 4);
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    let latestPlainTextSummary = "";

    function setError(fieldName, message) {
      const input = form.querySelector(`[name="${fieldName}"]`);
      const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
      if (input) {
        if (message) {
          input.setAttribute("aria-invalid", "true");
        } else {
          input.removeAttribute("aria-invalid");
        }
      }
      if (errorEl) errorEl.textContent = message || "";
    }

    function clearAllErrors() {
      form.querySelectorAll("[data-error-for]").forEach((el) => {
        el.textContent = "";
      });
      form.querySelectorAll("[aria-invalid]").forEach((el) => {
        el.removeAttribute("aria-invalid");
      });
      if (statusBanner) {
        statusBanner.hidden = true;
        statusBanner.classList.remove("is-error");
        statusBanner.textContent = "";
      }
    }

    function validateFiles(input, listId) {
      const listEl = document.getElementById(listId);
      if (listEl) listEl.textContent = "";
      if (!input || !input.files || input.files.length === 0) return "";

      if (input.files.length > maxFiles) {
        return `Please select up to ${maxFiles} image files.`;
      }

      const summaryLines = [];
      for (const file of input.files) {
        if (!allowedTypes.includes(file.type)) {
          return `"${file.name}" is not a supported image format. Use JPG, PNG, or WebP.`;
        }
        const sizeMB = file.size / (1024 * 1024);
        if (sizeMB > maxSizeMB) {
          return `"${file.name}" exceeds the ${maxSizeMB} MB per-file limit.`;
        }
        summaryLines.push(`${file.name} (${sizeMB.toFixed(1)} MB)`);
      }

      if (listEl) {
        summaryLines.forEach((line) => {
          const item = document.createElement("div");
          item.textContent = line;
          listEl.appendChild(item);
        });
      }
      return "";
    }

    if (acPhotosInput) {
      acPhotosInput.addEventListener("change", () => {
        setError("acPhotos", validateFiles(acPhotosInput, "acPhotos-list"));
      });
    }
    if (refPhotosInput) {
      refPhotosInput.addEventListener("change", () => {
        setError("referenceImages", validateFiles(refPhotosInput, "referenceImages-list"));
      });
    }

    function getFileNames(input) {
      if (!input || !input.files || input.files.length === 0) return [];
      return Array.from(input.files).map((f) => f.name);
    }

    function buildSummaryText(data) {
      const lines = [
        config.emailSubjectPrefix || "Custom AC Studio — Quotation Enquiry",
        "----------------------------------------",
        `Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone / WhatsApp: ${data.phone}`,
        `Customer Type: ${data.customerType}`,
        `Project Location: ${data.location}`,
        "",
        `AC Brand / Model: ${data.acBrand || "Not specified"}`,
        `AC Type: ${data.acType}`,
        `Quantity: ${data.quantity}`,
        `Preferred Finish: ${data.preferredFinish}`,
        `Intended Environment: ${data.environment}`,
        `Design Preferences: ${data.designPreferences || "Not specified"}`,
        "",
        "Project Description:",
        data.projectDescription
      ];

      if (data.acPhotoNames.length > 0 || data.referenceNames.length > 0) {
        lines.push("");
        lines.push("Selected Images (please attach manually when sending):");
        if (data.acPhotoNames.length > 0) {
          lines.push(`- AC Photos: ${data.acPhotoNames.join(", ")}`);
        }
        if (data.referenceNames.length > 0) {
          lines.push(`- Interior / Reference Images: ${data.referenceNames.join(", ")}`);
        }
      }
      return lines.join("\n");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearAllErrors();

      const data = {
        fullName: form.fullName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        customerType: form.customerType.value.trim(),
        location: form.location.value.trim(),
        acBrand: form.acBrand.value.trim(),
        acType: form.acType.value.trim(),
        quantity: form.quantity.value.trim(),
        preferredFinish: form.preferredFinish.value.trim(),
        environment: form.environment.value.trim(),
        designPreferences: form.designPreferences.value.trim(),
        projectDescription: form.projectDescription.value.trim(),
        acPhotoNames: getFileNames(acPhotosInput),
        referenceNames: getFileNames(refPhotosInput)
      };

      const errors = {};

      if (data.fullName.length < 2) errors.fullName = "Please enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
        errors.email = "Please enter a valid email address.";
      }
      const phoneDigits = sanitizePhoneDigits(data.phone);
      if (phoneDigits.length < 7 || phoneDigits.length > 16) {
        errors.phone = "Please enter a valid phone number (7 to 16 digits).";
      }
      if (!data.customerType) errors.customerType = "Please select a customer type.";
      if (data.location.length < 2) errors.location = "Please enter the project city or location.";
      if (!data.acType) errors.acType = "Please select an AC unit type.";
      const qtyNum = Number(data.quantity);
      if (!Number.isInteger(qtyNum) || qtyNum < 1 || qtyNum > 500) {
        errors.quantity = "Enter a whole number between 1 and 500.";
      }
      if (!data.preferredFinish) errors.preferredFinish = "Please select a finish direction.";
      if (!data.environment) errors.environment = "Please select an intended environment.";
      if (data.projectDescription.length < 10) {
        errors.projectDescription = "Please share a brief description of your project (at least 10 characters).";
      }

      const acFileErr = validateFiles(acPhotosInput, "acPhotos-list");
      const refFileErr = validateFiles(refPhotosInput, "referenceImages-list");
      if (acFileErr) errors.acPhotos = acFileErr;
      if (refFileErr) errors.referenceImages = refFileErr;

      const errorKeys = Object.keys(errors);
      if (errorKeys.length > 0) {
        errorKeys.forEach((key) => setError(key, errors[key]));
        if (statusBanner) {
          statusBanner.textContent = `Please review ${errorKeys.length} highlighted field${errorKeys.length > 1 ? "s" : ""} before continuing.`;
          statusBanner.classList.add("is-error");
          statusBanner.hidden = false;
        }
        const firstInvalid = form.querySelector(`[name="${errorKeys[0]}"]`);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // 10 paired fields (5 balanced rows) + 2 full-width fields
      const summaryRows = [
        ["Name", data.fullName],
        ["Email", data.email],
        ["Phone / WhatsApp", data.phone],
        ["Customer Type", data.customerType],
        ["Location", data.location],
        ["AC Brand / Model", data.acBrand || "Not specified"],
        ["AC Type", data.acType],
        ["Quantity", String(qtyNum)],
        ["Preferred Finish", data.preferredFinish],
        ["Intended Environment", data.environment],
        ["Design Preferences", data.designPreferences || "Not specified", true],
        ["Project Description", data.projectDescription, true]
      ];

      if (data.acPhotoNames.length > 0) {
        summaryRows.push(["AC Unit Photos", data.acPhotoNames.join(", "), true]);
      }
      if (data.referenceNames.length > 0) {
        summaryRows.push(["Interior / Reference Images", data.referenceNames.join(", "), true]);
      }

      reviewSummary.innerHTML = "";
      summaryRows.forEach(([label, value, isFull]) => {
        const row = document.createElement("div");
        row.className = `review-row${isFull ? " review-row-full" : ""}`;
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;
        row.appendChild(dt);
        row.appendChild(dd);
        reviewSummary.appendChild(row);
      });

      if (uploadReminder) {
        const totalFiles = data.acPhotoNames.length + data.referenceNames.length;
        if (totalFiles > 0) {
          uploadReminder.textContent =
            "Note on selected photos: Browsers cannot attach local files automatically to WhatsApp or mailto: links. Please attach your selected image(s) directly inside WhatsApp or your email client before sending.";
          uploadReminder.hidden = false;
        } else {
          uploadReminder.hidden = true;
        }
      }

      latestPlainTextSummary = buildSummaryText(data);

      const configuredWA = sanitizePhoneDigits(config.whatsappNumber);
      const configuredEmail = isSafeText(config.email) ? config.email.trim() : "";
      const subject = `${config.emailSubjectPrefix || "Custom AC Studio — Quotation Enquiry"} (${data.fullName})`;

      if (sendWhatsappBtn) {
        if (configuredWA.length >= 7) {
          sendWhatsappBtn.href = `https://wa.me/${configuredWA}?text=${encodeURIComponent(latestPlainTextSummary)}`;
          sendWhatsappBtn.hidden = false;
        } else {
          sendWhatsappBtn.hidden = true;
        }
      }

      if (sendEmailBtn) {
        if (configuredEmail) {
          sendEmailBtn.href = `mailto:${configuredEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(latestPlainTextSummary)}`;
          sendEmailBtn.hidden = false;
        } else {
          sendEmailBtn.hidden = true;
        }
      }

      if (configMissingAlert) {
        const missing = [];
        if (configuredWA.length < 7) missing.push("whatsappNumber (primary)");
        if (!configuredEmail) missing.push("email (alternative)");
        if (missing.length > 0) {
          configMissingAlert.textContent =
            `Contact link setup required: Add ${missing.join(" and ")} in config.js to enable direct sending buttons. In the meantime, use "Copy Summary" below to share your enquiry.`;
          configMissingAlert.hidden = false;
        } else {
          configMissingAlert.hidden = true;
        }
      }

      if (copyFeedback) copyFeedback.textContent = "";
      form.hidden = true;
      reviewPanel.hidden = false;

      // Scroll smoothly to #quote so sticky sidebar remains aligned; focus heading cleanly without outer box ring
      if (quoteSection) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        quoteSection.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      }
      if (reviewHeading) {
        reviewHeading.focus({ preventScroll: true });
      }
    });

    if (editBtn) {
      editBtn.addEventListener("click", () => {
        reviewPanel.hidden = true;
        form.hidden = false;
        if (quoteSection) {
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          quoteSection.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        }
        form.fullName.focus({ preventScroll: true });
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!latestPlainTextSummary) return;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(latestPlainTextSummary);
          } else {
            const temp = document.createElement("textarea");
            temp.value = latestPlainTextSummary;
            temp.setAttribute("readonly", "");
            temp.style.position = "fixed";
            temp.style.opacity = "0";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          if (copyFeedback) {
            copyFeedback.textContent = "Enquiry summary copied to your clipboard.";
          }
        } catch (err) {
          if (copyFeedback) {
            copyFeedback.textContent = "Unable to copy automatically. Please select and copy the summary details above.";
          }
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     12. Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    initNavigationAndScroll();
    initScrollReveals();
    initComparisonSlider();
    initFinishSelector();
    initLightbox();
    initPortfolioFilters();
    initFaqAccordion();
    initEnquiryForm();
  });
})();

/**
 * Custom AC Studio — Editable Site Configuration
 * ----------------------------------------------------------------------------
 * Edit the values below to personalize your business identity, contact links,
 * social profiles, and service notes. All fields default to clearly marked
 * placeholder/empty values so no fictional details are accidentally published.
 *
 * IMPORTANT:
 * - WhatsApp is configured as the PRIMARY enquiry channel.
 *   Replace `whatsappNumber` with digits only, including country code, no "+" or spaces
 *   (e.g. "15551234567" or "447700900123"). Leave blank "" until ready.
 * - Email is configured as the SECONDARY enquiry alternative.
 *   Replace `email` with your real enquiry email address (e.g. "hello@yourdomain.com").
 * - Save this file and refresh index.html in your browser to see changes immediately.
 */

window.STUDIO_CONFIG = {
  // Brand Identity
  businessName: "Custom AC Studio",
  tagline: "Architectural hydro-dipped air conditioner casings",
  coreMessage: "We don't just customize air conditioners. We make them belong in your space.",
  year: "2026",

  // Contact Details (Replace with your real details before publishing)
  whatsappNumber: "", // PRIMARY channel — digits only with country code, no "+" or spaces. Example: "447700900000"
  email: "",          // SECONDARY alternative — Example: "enquiries@yourbusiness.com"
  phone: "",          // Optional display phone — Example: "+1 000 000 0000"
  location: "Location to be configured", // Example: "London & Surrounding Areas"
  serviceArea: "Available by appointment — update service coverage in config.js",
  businessHours: "Hours to be configured",

  // Default subject line for prepared email enquiries
  emailSubjectPrefix: "Custom AC Studio — Quotation Enquiry",

  // Social Profiles (Leave empty "" to keep hidden from the footer)
  socialLinks: {
    instagram: "", // Example: "https://instagram.com/yourhandle"
    pinterest: "", // Example: "https://pinterest.com/yourhandle"
    linkedin: "",  // Example: "https://linkedin.com/company/yourcompany"
    behance: ""    // Example: "https://behance.net/yourhandle"
  },

  // Editable handover & turnaround notes used in Process and FAQ sections
  serviceNotes: {
    handoverStepTitle: "Handover",
    handoverStepSummary:
      "Inspected panels are wrapped for pickup, delivery, or coordination with your HVAC installer. Confirm local fitting options during consultation.",
    typicalLeadTime:
      "Lead times depend on casing complexity, film selection, curing schedule, and unit quantity. Confirm exact turnaround during consultation.",
    warrantyNote:
      "Custom coating applies strictly to removable exterior plastic casing panels. Internal mechanical, electrical, and refrigeration components are never modified. Always confirm manufacturer warranty terms with your HVAC supplier or installer before refinishing.",
    maxUploadFileSizeMB: 5,
    maxUploadFilesPerField: 4
  },

  // Honest notice shown on sample imagery and testimonials placeholder section
  conceptDisclaimer:
    "Illustrative Concept Visuals: Sample imagery shown across this site demonstrates design direction and potential casing finishes. Replace with verified studio photography as real projects are completed.",

  // Testimonial Slots (Leave empty [] until you have real, approved client quotes)
  // Example entry structure:
  // {
  //   quote: "Your real client quote here.",
  //   author: "Client Full Name",
  //   role: "Interior Designer, Studio Name",
  //   projectContext: "Residential living room, 2 wall-mounted units"
  // }
  testimonials: []
};

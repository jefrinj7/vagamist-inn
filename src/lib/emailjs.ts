// ─────────────────────────────────────────────────────────────
// EmailJS configuration
// ─────────────────────────────────────────────────────────────
// Steps to set up:
// 1. Go to https://www.emailjs.com and create a free account
// 2. Add an Email Service (Gmail recommended) → copy the Service ID below
// 3. Create an Email Template for each form → copy the Template IDs below
// 4. Go to Account → API Keys → copy your Public Key below
// ─────────────────────────────────────────────────────────────

export const EMAILJS_CONFIG = {
  publicKey: "YOUR_PUBLIC_KEY",         // Account → API Keys
  serviceId: "YOUR_SERVICE_ID",         // Email Services → Service ID

  // Template IDs — create one template per form in EmailJS dashboard
  templates: {
    contact: "YOUR_CONTACT_TEMPLATE_ID",
    booking: "YOUR_BOOKING_TEMPLATE_ID",
    banquet: "YOUR_BANQUET_TEMPLATE_ID",
  },
} as const;

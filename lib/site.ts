/**
 * Central content + contact config.
 * Update these values to keep the site in sync across all sections.
 */

export const site = {
  name: "Kavieshwara M",
  shortName: "Kavie",
  title: "Founder, Optify AI — AI Automation Developer",
  role: "AI Automation Developer",
  company: "Optify AI",
  oneLiner: "I build AI automation systems that save businesses 20+ hours a week.",
  subOneLiner:
    "WhatsApp bots, CRM automation, AI voice agents, and modern web development — built to ship fast and run on autopilot.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "kavieshwara.web@gmail.com",
  whatsappNumber: "9487845502", // display / wa.me link (include country code)
  whatsappIntl: "919487845502", // 91 + number, used for wa.me
  phone: "9025929032",
  phoneIntl: "919025929032",
  url: "https://kavie.dev",
  twitter: "@kavie",
  // Public Google Drive folders — sample work & client testimonials
  sampleWorkUrl:
    "https://drive.google.com/drive/folders/107VcvLAzHjoZQbneAHikn994Z1vQKdwq?usp=sharing",
  testimonialsUrl:
    "https://drive.google.com/drive/folders/1TiYdnyYkZR7J-Vcj4rooBYOcgCjt8nHs?usp=sharing",
} as const;

export const WHATSAPP_LINK = `https://wa.me/${site.whatsappIntl}?text=${encodeURIComponent(
  "Hi Kavie, I saw your portfolio and I'd like to talk about an AI automation project."
)}`;

export const TEL_LINK = `tel:+${site.phoneIntl}`;

export const MAIL_LINK = `mailto:${site.email}?subject=${encodeURIComponent(
  "Project enquiry — AI automation"
)}`;

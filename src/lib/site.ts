/**
 * Single source of truth for site-wide settings.
 * Contact details are read from environment variables and HIDDEN everywhere until they are set.
 */
const env = (v?: string) => (v && v.trim() ? v.trim() : "");

export const site = {
  name: "Engrity Guyana",
  shortName: "Engrity",
  legalName: "Engrity Guyana", // TODO: confirm legal entity name before launch
  parentName: "Engrity Group",
  parentUrl: "https://engrity.com",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) || "https://engrity.gy").replace(/\/$/, ""),
  locale: "en_GY",
  language: "en",
  tagline: "International Standards. Local Expertise. Building Guyana’s Future.",
  description:
    "Engrity Guyana provides inspection and testing, independent compliance verification, technical training and skilled staffing for Guyana’s oil & gas, industrial, infrastructure and construction sectors.",
  foundedParent: 2011,
  yearsExperience: 15,
  country: "Guyana",
  countryCode: "GY",
  themeColor: "#0071fe",
  contact: {
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    address: env(process.env.NEXT_PUBLIC_CONTACT_ADDRESS),
    hours: env(process.env.NEXT_PUBLIC_CONTACT_HOURS),
    whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP),
  },
  social: {
    linkedin: env(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    youtube: env(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  },
  bookingUrl: env(process.env.NEXT_PUBLIC_BOOKING_URL),
  gaId: env(process.env.NEXT_PUBLIC_GA_ID),
  verification: {
    google: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
    bing: env(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION),
  },
} as const;

export const abs = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/inspection", children: true },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLegal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
] as const;

/**
 * Single source of truth for brand and contact details.
 * Replace these values with the client's real information before launch.
 */
export const siteConfig = {
  name: "Lumora Health",
  shortName: "Lumora",
  tagline: "Modern care, closer to home.",
  description:
    "Lumora Health is a multi-specialty medical group offering same-week appointments, telehealth visits and transparent pricing across the United States and Canada.",
  // On Vercel the production address is known at build time, so links and the sitemap
  // are right even if NEXT_PUBLIC_SITE_URL was never set.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  locale: "en-US",
  contact: {
    phone: "(415) 555-0132",
    emergencyPhone: "(415) 555-0199",
    email: "care@lumorahealth.example",
    address: {
      street: "410 Market Street, Suite 200",
      city: "San Francisco",
      region: "CA",
      postalCode: "94105",
      country: "US",
    },
  },
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "9:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed (emergency line open 24/7)" },
  ],
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    x: "https://x.com/",
    linkedin: "https://linkedin.com/",
  },
  developer: {
    name: "Lamia Kajal",
    url: "https://lamiakajal.com",
    github: "https://github.com/lamiakajal",
    linkedin: "https://www.linkedin.com/in/lamiakajal",
    /** Public profiles that search engines can use to connect the name to this site. */
    profiles: [
      "https://github.com/lamiakajal",
      "https://www.linkedin.com/in/lamiakajal",
      "https://www.youtube.com/@lamiakajal",
      "https://www.instagram.com/lamiakajal",
      "https://x.com/lamiakajal",
      "https://www.behance.net/lamiakajal",
      "https://www.pinterest.com/lamiakajal",
      "https://medium.com/@lamiakajal",
      "https://lamiakajal.blogspot.com",
      "https://www.facebook.com/lamiakajal",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;

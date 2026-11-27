import { doctors } from "@/data/doctors";
import { services } from "@/data/services";

type Route = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
};

/**
 * Public pages that exist and should be listed in the sitemap.
 * Add a static route here in the same commit that ships its page.
 */
const staticRoutes: Route[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/doctors", priority: 0.9, changeFrequency: "weekly" },
  { path: "/book", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.7, changeFrequency: "monthly" },
  { path: "/insurance", priority: 0.6, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/locations", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/notice-of-privacy-practices", priority: 0.3, changeFrequency: "yearly" },
  { path: "/accessibility", priority: 0.3, changeFrequency: "yearly" },
];

export const publicRoutes: Route[] = [
  ...staticRoutes,
  ...services.map((service) => ({
    path: `/services/${service.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  })),
  ...doctors.map((doctor) => ({
    path: `/doctors/${doctor.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  })),
];

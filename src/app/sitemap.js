
const BASE_URL = "https://www.sound-fusion-entertainment.com";

const lastSiteUpdate = new Date("2026-12-24");
const privacyPolicyLastUpdate = new Date("2026-12-25");

const serviceSlugs = [
  "live-sound-service",
  "dj-service",
  "weddings",
  "lighting-services",
];

const staticRoutes = [
  {
    path: "",
    lastModified: lastSiteUpdate,
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    path: "/about",
    lastModified: lastSiteUpdate,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services",
    lastModified: lastSiteUpdate,
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/gallery",
    lastModified: lastSiteUpdate,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/contact",
    lastModified: lastSiteUpdate,
    changeFrequency: "yearly",
    priority: 0.7,
  },
  {
    path: "/privacy-policy",
    lastModified: privacyPolicyLastUpdate,
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

export default function sitemap() {
  const pages = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const servicePages = serviceSlugs.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: lastSiteUpdate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...servicePages];
}

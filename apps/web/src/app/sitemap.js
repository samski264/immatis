const SITE = "https://www.immatis.com";

export default function sitemap() {
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/blog/rti-avdt`, changeFrequency: "monthly", priority: 0.6 },
    {
      url: `${SITE}/blog/rti-avdt/pourquoi-mon-dossier-part-en-rti`,
      lastModified: "2026-10-14",
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}

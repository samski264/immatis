const SITE = "https://www.immatis.com";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/result", "/example"],
    },
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}

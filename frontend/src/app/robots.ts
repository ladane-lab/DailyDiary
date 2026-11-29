import type { MetadataRoute } from "next";

const BASE_URL = "https://www.dailydiary.in";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/privacy", "/terms", "/contact"],
        disallow: [
          "/api/",
          "/dashboard",
          "/write",
          "/timeline",
          "/calendar",
          "/challenges",
          "/badges",
          "/settings",
          "/saved",
          "/export-print",
          "/explore",
          "/login",
          "/register",
          "/test-img",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

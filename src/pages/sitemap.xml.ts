import type { APIRoute } from "astro";
import { absoluteUrl } from "../lib/schema";
import { getTreatments, treatmentPath } from "../lib/treatments";

export const GET: APIRoute = async () => {
  const treatments = await getTreatments();
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    { loc: "/", lastmod: today, priority: "1.0" },
    { loc: "/tratamientos/", lastmod: today, priority: "0.8" },
    ...treatments.map((t) => ({
      loc: treatmentPath(t.id),
      lastmod: t.data.updated.toISOString().slice(0, 10),
      priority: "0.9",
    })),
    { loc: "/politica-de-cookies/", lastmod: today, priority: "0.1" },
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${absoluteUrl(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};

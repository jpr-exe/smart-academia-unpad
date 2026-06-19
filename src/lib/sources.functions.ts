import { createServerFn } from "@tanstack/react-start";

export type LiveAnnouncement = {
  title: string;
  url: string;
  date: string;
  excerpt: string;
};

// Decode common HTML entities returned by WordPress
function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8216;|&#8217;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&hellip;/g, "…")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n, 10)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function stripTags(s: string): string {
  return decodeEntities(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

/**
 * Fetches the latest announcements directly from unpad.ac.id via the
 * public WordPress REST API. This runs server-side (Cloudflare Worker
 * fetch) so the browser gets fresh, real data with full provenance URLs.
 */
export const fetchUnpadAnnouncements = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ items: LiveAnnouncement[]; fetchedAt: string; source: string }> => {
    const endpoint =
      "https://www.unpad.ac.id/wp-json/wp/v2/posts?categories_slug=pengumuman&per_page=10&_fields=title,link,date,excerpt";
    try {
      const res = await fetch(endpoint, {
        headers: { Accept: "application/json", "User-Agent": "SAPA-Bot/1.0 (academic-research)" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as Array<{
        title: { rendered: string };
        link: string;
        date: string;
        excerpt: { rendered: string };
      }>;
      const items: LiveAnnouncement[] = data.map((p) => ({
        title: stripTags(p.title.rendered),
        url: p.link,
        date: new Date(p.date).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        excerpt: stripTags(p.excerpt.rendered).slice(0, 180),
      }));
      return { items, fetchedAt: new Date().toISOString(), source: "unpad.ac.id" };
    } catch (err) {
      // Fallback so the UI stays usable even if the upstream site is blocked
      return {
        items: [],
        fetchedAt: new Date().toISOString(),
        source: `error: ${(err as Error).message}`,
      };
    }
  },
);

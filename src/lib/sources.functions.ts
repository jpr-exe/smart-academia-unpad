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

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

async function fetchViaWpJson(): Promise<LiveAnnouncement[]> {
  const url =
    "https://www.unpad.ac.id/wp-json/wp/v2/posts?per_page=10&_fields=title,link,date,excerpt";
  const res = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": UA, "Accept-Language": "id-ID,id;q=0.9,en;q=0.8" },
  });
  if (!res.ok) throw new Error(`wp-json HTTP ${res.status}`);
  const data = (await res.json()) as Array<{
    title: { rendered: string };
    link: string;
    date: string;
    excerpt: { rendered: string };
  }>;
  return data.map((p) => ({
    title: stripTags(p.title.rendered),
    url: p.link,
    date: new Date(p.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
    excerpt: stripTags(p.excerpt.rendered).slice(0, 180),
  }));
}

async function fetchViaHtml(): Promise<LiveAnnouncement[]> {
  const res = await fetch("https://www.unpad.ac.id/pengumuman/", {
    headers: { "User-Agent": UA, Accept: "text/html", "Accept-Language": "id-ID,id;q=0.9" },
  });
  if (!res.ok) throw new Error(`html HTTP ${res.status}`);
  const html = await res.text();
  // Match article entries on the announcements archive
  const items: LiveAnnouncement[] = [];
  const articleRe =
    /<h2[^>]*class="entry-title"[^>]*>\s*<a[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>\s*<\/h2>[\s\S]{0,600}?(?:<time[^>]*datetime="([^"]+)"[^>]*>([^<]+)<\/time>)?[\s\S]{0,1200}?(?:<div[^>]*class="entry-summary"[^>]*>([\s\S]*?)<\/div>)?/gi;
  let m: RegExpExecArray | null;
  while ((m = articleRe.exec(html)) && items.length < 10) {
    items.push({
      title: stripTags(m[2] ?? ""),
      url: m[1],
      date: m[4] ? stripTags(m[4]) : "Recent",
      excerpt: m[5] ? stripTags(m[5]).slice(0, 180) : "",
    });
  }
  return items;
}

export const fetchUnpadAnnouncements = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ items: LiveAnnouncement[]; fetchedAt: string; source: string }> => {
    const errors: string[] = [];
    for (const [name, fn] of [
      ["wp-json", fetchViaWpJson],
      ["html-scrape", fetchViaHtml],
    ] as const) {
      try {
        const items = await fn();
        if (items.length > 0) {
          return { items, fetchedAt: new Date().toISOString(), source: `unpad.ac.id via ${name}` };
        }
        errors.push(`${name}: empty`);
      } catch (err) {
        errors.push(`${name}: ${(err as Error).message}`);
      }
    }
    return { items: [], fetchedAt: new Date().toISOString(), source: `error: ${errors.join(" | ")}` };
  },
);

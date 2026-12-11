/** @type {import('next-sitemap').IConfig} */
const fs = require("fs");
const path = require("path");

const SITE_URL = "https://tawhid.is-a.dev";

const photoImages = [
  {
    src: "/perimg/tawhid-bin-omar-portrait.png",
    title: "Tawhid Bin Omar — Portrait",
    caption: "Tawhid Bin Omar, Bangladeshi problem solver, programmer, and STEM educator, portrait photo.",
  },
  {
    src: "/perimg/tawhid-bin-omar-profile.png",
    title: "Tawhid Bin Omar — Profile Photo",
    caption: "Tawhid Bin Omar profile photo — problem solver, programmer, and STEM educator.",
  },
  {
    src: "/perimg/tawhid-bin-omar-headshot.png",
    title: "Tawhid Bin Omar — Headshot",
    caption: "Tawhid Bin Omar headshot — Physics Olympiad champion, BdPhO National Champion and PHIGA #1 worldwide.",
  },
  {
    src: "/perimg/tawhid-bin-omar-portrait-2.jpg",
    title: "Tawhid Bin Omar — Portrait",
    caption: "Portrait photo of Tawhid Bin Omar, problem solver, programmer, and STEM educator from Bangladesh.",
  },
  {
    src: "/perimg/tawhid-bin-omar-photo-2025.png",
    title: "Tawhid Bin Omar — Photo 2025",
    caption: "Photo of Tawhid Bin Omar taken in 2025 — STEM educator and Olympiad mentor.",
  },
  {
    src: "/perimg/tawhid-bin-omar-photo-2026.png",
    title: "Tawhid Bin Omar — Photo 2026",
    caption: "Photo of Tawhid Bin Omar taken in 2026 — problem solver, programmer, and STEM educator.",
  },
  {
    src: "/sessions/tawhid-bin-omar-math-workshop.png",
    title: "Tawhid Bin Omar — Mathematics Problem-Solving Workshop",
    caption: "Tawhid Bin Omar leading a mathematics problem-solving workshop at St. Joseph Higher Secondary School in Dhaka, Bangladesh.",
  },
  {
    src: "/sessions/tawhid-bin-omar-math-bootcamp.jpg",
    title: "Tawhid Bin Omar — Mathematics Bootcamp Session",
    caption: "Tawhid Bin Omar teaching mathematics at St. Joseph Higher Secondary School Math Club in Dhaka during a Math Bootcamp session.",
  },
  {
    src: "/sessions/tawhid-bin-omar-physics-demonstration.jpg",
    title: "Tawhid Bin Omar — Physics Demonstration Session",
    caption: "Tawhid Bin Omar conducting a physics demonstration for community outreach in Bangladesh during a STEM education event.",
  },
  {
    src: "/sessions/tawhid-bin-omar-olympiad-mentorship.jpg",
    title: "Tawhid Bin Omar — Olympiad Mentorship Program",
    caption: "Tawhid Bin Omar mentoring Bangladesh Physics Olympiad (BdPhO) and mathematics Olympiad students at St. Joseph Higher Secondary School.",
  },
  {
    src: "/sessions/tawhid-bin-omar-teaching-session.jpg",
    title: "Tawhid Bin Omar — STEM Teaching Session",
    caption: "A STEM teaching session led by Tawhid Bin Omar, President of the St. Joseph Higher Secondary School Math Club.",
  },
  {
    src: "/sessions/tawhid-bin-omar-8thjmm-speech.JPG",
    title: "Tawhid Bin Omar — 8th Josephite Math Mania Speech",
    caption: "Tawhid Bin Omar speaking at the 8th Josephite Math Mania in Dhaka, Bangladesh.",
  },
  {
    src: "/sessions/ndsctnp1.png",
    title: "Tawhid Bin Omar — STEM Teaching Session 1",
    caption: "Tawhid Bin Omar leading a STEM teaching session in Bangladesh — students working through mathematics and science problems.",
  },
  {
    src: "/sessions/ndsctnp2.png",
    title: "Tawhid Bin Omar — STEM Teaching Session 2",
    caption: "Tawhid Bin Omar explaining a problem during a collaborative STEM teaching session in Bangladesh.",
  },
  {
    src: "/sessions/ndsctnp3.png",
    title: "Tawhid Bin Omar — STEM Teaching Session 3",
    caption: "Tawhid Bin Omar conducting a mathematics or physics lesson during STEM outreach in Bangladesh.",
  },
  {
    src: "/sessions/ndsctnp4.png",
    title: "Tawhid Bin Omar — STEM Teaching Session 4",
    caption: "Tawhid Bin Omar interacting with students during a classroom STEM discussion in Bangladesh.",
  },
  {
    src: "/sessions/ndsctnp5.png",
    title: "Tawhid Bin Omar — STEM Teaching Session 5",
    caption: "Tawhid Bin Omar wrapping up a mathematics and science workshop for students in Bangladesh.",
  },
  {
    src: "/sessions/tnp.png",
    title: "Tawhid Bin Omar — Team Nokkhotropoth",
    caption: "Team Nokkhotropoth, co-founded by Tawhid Bin Omar to build assistive robotics and autonomous systems in Bangladesh.",
  },
  {
    src: "/sessions/tnp2.png",
    title: "Team Nokkhotropoth — Building an Autonomous Drone",
    caption: "Members of Team Nokkhotropoth building an autonomous drone with self positioning system.",
  },
  {
    src: "/sessions/uiu.png",
    title: "Tawhid Bin Omar — CanSat Competition Interview at United International University",
    caption: "Tawhid Bin Omar giving a CanSat competition interview at United International University in Dhaka, Bangladesh.",
  },
  {
    src: "/sessions/vp.png",
    title: "Tawhid Bin Omar — Vice President, Josephite Math Club",
    caption: "Tawhid Bin Omar serving as Vice President of the Josephite Math Club at St. Joseph Higher Secondary School.",
  },
  {
    src: "/sessions/president.png",
    title: "Tawhid Bin Omar — President, Josephite Math Club",
    caption: "Tawhid Bin Omar serving as President of the Josephite Math Club, one of the largest student mathematics clubs in Bangladesh.",
  },
  {
    src: "/sessions/image.png",
    title: "Josephite Math Club — Management Team",
    caption: "The Josephite Math Club management team at St. Joseph Higher Secondary School in Dhaka, Bangladesh.",
  },
  {
    src: "/sessions/bdoaanatimg.png",
    title: "Tawhid Bin Omar — BDOAA National Event",
    caption: "Tawhid Bin Omar at a BDOAA national event with Bangladesh's Olympiad community.",
  },
];

const photoImageBySrc = new Map(photoImages.map((image) => [image.src, image]));

// Images that identify the site but are not always rendered as <img> elements.
const identityImages = [
  {
    src: "/tawhid.png",
    title: "Tawhid Bin Omar — Profile Photo",
    caption:
      "Official profile photo of Tawhid Bin Omar, Bangladeshi problem solver, programmer, and STEM educator.",
  },
  {
    src: "/og-image.png",
    title: "Tawhid Bin Omar — Portfolio Preview",
    caption:
      "Preview image for the portfolio of Tawhid Bin Omar — problem solver, programmer, and STEM educator.",
  },
];

const imageExtensions = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".gif",
  ".svg",
]);

const decodeHtml = (value) =>
  (value || "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const normalizeImageSrc = (src) => {
  const decoded = decodeHtml(src);
  if (!decoded || decoded.startsWith("data:") || decoded.startsWith("blob:")) {
    return null;
  }

  const nextImageMatch = decoded.match(/[?&]url=([^&]+)/);
  const raw = nextImageMatch ? decodeURIComponent(nextImageMatch[1]) : decoded;
  if (!raw) return null;

  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    try {
      const url = new URL(raw);
      return url.origin === SITE_URL ? url.pathname : null;
    } catch {
      return null;
    }
  }

  return raw.startsWith("/") ? raw : null;
};

const isImagePath = (src) =>
  imageExtensions.has(path.extname(src.split("?")[0]).toLowerCase());

const routeFromHtmlFile = (filePath, root) => {
  const relative = path.relative(root, filePath).replace(/\\/g, "/");
  if (!relative.endsWith(".html")) return null;

  const withoutExtension = relative.slice(0, -5);
  if (
    withoutExtension === "index" ||
    withoutExtension === "404" ||
    withoutExtension === "500" ||
    withoutExtension.startsWith("_") ||
    withoutExtension.includes("[")
  ) {
    return withoutExtension === "index" ? "/" : null;
  }

  return `/${withoutExtension}`;
};

/**
 * Read the generated HTML so every rendered <img> is represented in the image
 * sitemap. This avoids maintaining a second, easy-to-forget image list.
 */
const collectRenderedPageImages = () => {
  const root = path.join(process.cwd(), ".next", "server", "app");
  if (!fs.existsSync(root)) return null;

  const pages = new Map();
  const directories = [root];

  while (directories.length > 0) {
    const directory = directories.pop();
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        directories.push(fullPath);
        continue;
      }
      if (!entry.isFile() || !entry.name.endsWith(".html")) continue;

      const route = routeFromHtmlFile(fullPath, root);
      if (!route) continue;

      const html = fs.readFileSync(fullPath, "utf8");
      const images = new Map();
      const imageTags = html.match(/<img\b[^>]*>/gi) || [];

      for (const tag of imageTags) {
        const src = normalizeImageSrc(
          tag.match(/\bsrc="([^"]*)"/i)?.[1]
        );
        if (!src || !isImagePath(src)) continue;

        const alt = decodeHtml(tag.match(/\balt="([^"]*)"/i)?.[1]).trim();
        const title =
          decodeHtml(tag.match(/\btitle="([^"]*)"/i)?.[1]).trim() ||
          alt ||
          path.basename(src);
        const caption = alt || title;

        if (!images.has(src)) {
          images.set(src, { src, title, caption });
        }
      }

      if (images.size > 0) {
        pages.set(route, [...images.values()]);
      }
    }
  }

  return pages;
};

const toImageEntry = (image, siteUrl) => {
  const override = photoImageBySrc.get(image.src);
  return {
    loc: new URL(image.src, siteUrl),
    title: override?.title ?? image.title,
    caption: override?.caption ?? image.caption,
    license: new URL("/license", siteUrl),
    geoLocation: "Dhaka, Bangladesh",
  };
};

const pagePriority = (route) => {
  if (route === "/") return 1;
  if (route.startsWith("/writing/")) return 0.6;
  return 0.8;
};

module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ['/api/*'],
  transform: async (config, path) => ({
    loc: path,
    changefreq: path === '/' ? 'weekly' : 'monthly',
    priority: pagePriority(path),
    lastmod: new Date().toISOString(),
  }),
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
  additionalPaths: async (config) => {
    const renderedPages = collectRenderedPageImages();
    const entries = [];

    if (renderedPages) {
      for (const [route, images] of renderedPages) {
        entries.push({
          loc: route,
          changefreq: route === "/" ? "weekly" : "monthly",
          priority: pagePriority(route),
          lastmod: new Date().toISOString(),
          images: images.map((image) => toImageEntry(image, config.siteUrl)),
        });
      }
    }

    const homeEntry = entries.find((entry) => entry.loc === "/");
    const homeImages = homeEntry ? homeEntry.images : [];
    const knownHomeImages = new Set(
      homeImages.map((image) => image.loc.toString())
    );

    const fallbackImages = renderedPages ? [] : photoImages;
    for (const image of [...fallbackImages, ...identityImages]) {
      const entry = toImageEntry(image, config.siteUrl);
      if (!knownHomeImages.has(entry.loc.toString())) {
        homeImages.push(entry);
        knownHomeImages.add(entry.loc.toString());
      }
    }

    if (!homeEntry) {
      entries.push({
        loc: "/",
        changefreq: "weekly",
        priority: 1,
        lastmod: new Date().toISOString(),
        images: homeImages,
      });
    } else if (homeImages.length > 0) {
      homeEntry.images = homeImages;
    }

    return entries;
  },
};
  
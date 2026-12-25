import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  EXPERIENCE,
  FLAGSHIP_PROJECTS,
  PROFILE,
  SELECTED_PROJECTS,
  SITE,
  SKILLS,
  SOCIALS,
} from "../src/data/content.js";
import { getMetaForPath, SITE_URL } from "../src/lib/seo.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");

if (SITE_URL.includes("vercel.app")) {
  throw new Error(`CRITICAL SEO ERROR: SITE_URL cannot be a vercel.app domain! Detected: ${SITE_URL}`);
}

const BUILT = new Date().toISOString().slice(0, 10);

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function setMeta(html, attribute, key, value) {
  const pattern = new RegExp(
    `<meta\\s+${attribute}=["']${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["'][^>]*>`,
    "i"
  );
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function setCanonical(html, href) {
  const tag = `<link rel="canonical" href="${escapeHtml(href)}" />`;
  const pattern = /<link\s+rel="canonical"[^>]*>/i;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function setSchema(html, schema) {
  const tag = `<script type="application/ld+json" id="page-schema">\n${JSON.stringify(
    schema,
    null,
    2
  )}\n    </script>`;
  const pattern =
    /<script type="application\/ld\+json" id="page-schema">[\s\S]*?<\/script>/;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function setNoscript(html, bodyHtml) {
  const tag = `<noscript>\n${bodyHtml}\n      </noscript>`;
  const pattern = /<noscript>[\s\S]*?<\/noscript>/;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html;
}

function applyMeta(html, meta) {
  let output = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`
  );
  output = setMeta(output, "name", "description", meta.description);
  output = setMeta(output, "name", "author", PROFILE.name);
  output = setMeta(output, "name", "robots", meta.noindex ? "noindex, nofollow" : "index, follow");
  output = setCanonical(output, meta.canonical);
  output = setMeta(output, "property", "og:type", meta.type);
  output = setMeta(output, "property", "og:site_name", PROFILE.name);
  output = setMeta(output, "property", "og:title", meta.title);
  output = setMeta(output, "property", "og:description", meta.description);
  output = setMeta(output, "property", "og:url", meta.canonical);
  output = setMeta(output, "property", "og:image", meta.image);
  output = setMeta(output, "property", "og:image:width", "1200");
  output = setMeta(output, "property", "og:image:height", "630");
  output = setMeta(output, "property", "og:image:alt", meta.imageAlt);
  output = setMeta(output, "name", "twitter:card", "summary_large_image");
  output = setMeta(output, "name", "twitter:site", "@abdelfetah78");
  output = setMeta(output, "name", "twitter:creator", "@abdelfetah78");
  output = setMeta(output, "name", "twitter:title", meta.title);
  output = setMeta(output, "name", "twitter:description", meta.description);
  output = setMeta(output, "name", "twitter:image", meta.image);
  output = setMeta(output, "name", "twitter:image:alt", meta.imageAlt);
  output = setSchema(output, meta.jsonLd);
  if (meta.noscript) {
    output = setNoscript(output, meta.noscript);
  }
  return output;
}

async function writeRoute(route, html) {
  const clean = route.replace(/^\/+/, "");
  const directory = path.join(DIST, clean);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), html, "utf8");
  await writeFile(path.join(DIST, `${clean}.html`), html, "utf8");
}

/* Readable content for visitors and crawlers without JavaScript. */
const p = (text) => `<p>${escapeHtml(text)}</p>`;
const list = (items) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
const wrap = (html) =>
  `<div style="max-width:42rem;margin:3rem auto;padding:0 1.25rem">${html}</div>`;

function homeNoscript() {
  return wrap(`
<h1>${escapeHtml(PROFILE.name)}</h1>
${p(SITE.description)}
<h2>Work</h2>
${FLAGSHIP_PROJECTS.map((item) => `<h3><a href="${item.route}">${escapeHtml(item.title)}</a></h3>${p(item.summary)}`).join("\n")}
${SELECTED_PROJECTS.map((item) => `<h3>${escapeHtml(item.title)}</h3>${p(item.summary)}`).join("\n")}
<h2>Experience and education</h2>
${EXPERIENCE.map((item) => `<h3>${escapeHtml(item.title)}</h3>${p(item.period)}${p(item.summary)}${list(item.points)}`).join("\n")}
<h2>Skills</h2>
${list(SKILLS.map((skill) => `${skill.area}: ${skill.items}`))}
<h2>Contact</h2>
<p><a href="mailto:${PROFILE.email}">${PROFILE.email}</a>, <a href="${SOCIALS.linkedin}">LinkedIn</a>, <a href="${SOCIALS.github}">GitHub</a></p>`);
}

function caseStudyNoscript(project) {
  const { problem, decisions, result, limits } = project.caseStudy;
  return wrap(`
<p><a href="/">${escapeHtml(PROFILE.name)}</a></p>
<h1>${escapeHtml(project.title)}</h1>
${p(project.headline)}
${p(`${project.role}. ${project.statusLabel}, ${project.periodLabel}.`)}
${p(`Built with ${project.stack.join(", ")}.`)}
<h2>${project.confidential ? "The product" : "The problem"}</h2>
${problem.map(p).join("")}
<h2>My part</h2>
${list(project.contributions)}
${decisions.length ? "<h2>Key decisions</h2>" : ""}
${decisions.map((item) => `<h3>${escapeHtml(item.title)}</h3>${p(item.body)}`).join("")}
<h2>Where it stands</h2>
${result.map(p).join("")}
<h2>${project.confidential ? "What I keep private" : "Limits"}</h2>
${limits.map(p).join("")}`);
}

async function main() {
  const base = await readFile(path.join(DIST, "index.html"), "utf8");

  await writeFile(
    path.join(DIST, "index.html"),
    applyMeta(base, { ...getMetaForPath("/"), noscript: homeNoscript() }),
    "utf8"
  );

  for (const project of FLAGSHIP_PROJECTS) {
    await writeRoute(
      project.route,
      applyMeta(base, {
        ...getMetaForPath(project.route),
        noscript: caseStudyNoscript(project),
      })
    );
    console.log(`static route: ${project.route}/index.html`);
  }

  await writeFile(
    path.join(DIST, "404.html"),
    applyMeta(base, {
      ...getMetaForPath("/"),
      title: `Page not found | ${PROFILE.name}`,
      description: "This page does not exist.",
      canonical: `${SITE_URL}/404`,
      noindex: true,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Page not found",
      },
      noscript: wrap(`<h1>Page not found</h1><p><a href="/">Go to the home page</a></p>`),
    }),
    "utf8"
  );

  const urls = [
    { loc: `${SITE_URL}/`, priority: "1.0", changefreq: "weekly" },
    ...FLAGSHIP_PROJECTS.map((project) => ({
      loc: `${SITE_URL}${project.route}`,
      priority: "0.8",
      changefreq: "monthly",
    })),
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, priority, changefreq }) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${BUILT}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  if (sitemap.includes("vercel.app")) {
    throw new Error("CRITICAL SEO ERROR: sitemap.xml contains a vercel.app reference!");
  }
  await writeFile(path.join(DIST, "sitemap.xml"), sitemap, "utf8");
  await writeFile(path.join(PUBLIC, "sitemap.xml"), sitemap, "utf8");

  const robots = `User-agent: *
Allow: /
Disallow: /404

Sitemap: ${SITE_URL}/sitemap.xml
`;
  if (robots.includes("vercel.app")) {
    throw new Error("CRITICAL SEO ERROR: robots.txt contains a vercel.app reference!");
  }
  await writeFile(path.join(DIST, "robots.txt"), robots, "utf8");
  await writeFile(path.join(PUBLIC, "robots.txt"), robots, "utf8");

  console.log(`sitemap: ${urls.length} URLs (written to dist and public)`);
  console.log(`robots: written to dist and public`);
  console.log(`canonical base: ${SITE_URL}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

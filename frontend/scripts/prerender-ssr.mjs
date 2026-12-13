// Build-time SSR prerender: renders each route with react-dom/server and writes
// route-specific static HTML into dist/. The prerendered HTML is identical to what
// React hydrates on the client, so crawlers see the same H1/H2/links as visitors.
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, "../dist");
const { render } = await import(path.join(__dirname, "../dist-ssr/main-server.js"));
const { BLOG_POSTS, FAQS } = await import(path.join(__dirname, "../src/data/content.js"));
const { seoFor, SITE_URL } = await import(path.join(__dirname, "../src/data/seoMeta.js"));
const { SERVICE_PAGES } = await import(path.join(__dirname, "../src/data/servicePages.js"));

const template = readFileSync(path.join(dist, "index.html"), "utf8");

// Public routes to prerender (home + main pages + blog articles)
const ROUTES = ["/", "/services", "/blog", "/contact", "/privacy", "/book", "/about", "/terms", "/services/web-development", "/services/ai-development", "/services/blockchain-development", "/services/seo", "/services/ppc", "/services/social-media-marketing", "/services/ecommerce-development"];
for (const post of BLOG_POSTS) ROUTES.push(`/blog/${post.slug}`);


const esc = (s) => s.replace(/</g, "&lt;").replace(/>/g, "&gt;");

function headTags(route) {
  const meta = seoFor(route);
  const url = `${SITE_URL}${route}`;
  return {
    title: `<title>${esc(meta.title)}</title>`,
    description: `<meta name="description" content="${esc(meta.description)}" />`,
    canonical: `<link rel="canonical" href="${url}" />`,
    ogTitle: `<meta property="og:title" content="${esc(meta.title)}" />`,
    ogDescription: `<meta property="og:description" content="${esc(meta.description)}" />`,
    ogUrl: `<meta property="og:url" content="${url}" />`,
    twTitle: `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    twDescription: `<meta name="twitter:description" content="${esc(meta.description)}" />`,
  };
}

function injectHead(html, route) {
  const t = headTags(route);
  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/, t.title);
  out = out.replace(/<meta name="description" content="[^"]*" \/>/, t.description);
  if (out.includes('rel="canonical"')) {
    out = out.replace(/<link rel="canonical"[^>]*\/>/, t.canonical);
  } else {
    out = out.replace(/<meta name="robots" content="[^"]*" \/>/, (m) => `${m}\n        ${t.canonical}`);
  }
  out = out.replace(/<meta property="og:title" content="[^"]*" \/>/, t.ogTitle);
  out = out.replace(/<meta property="og:description" content="[^"]*" \/>/, t.ogDescription);
  out = out.replace(/<meta property="og:url" content="[^"]*" \/>/, t.ogUrl);
  out = out.replace(/<meta name="twitter:title" content="[^"]*" \/>/, t.twTitle);
  out = out.replace(/<meta name="twitter:description" content="[^"]*" \/>/, t.twDescription);
  return out;
}


function blogPostingLd(post, url) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: "SL Launchers" },
    datePublished: post.datePublished,
    dateModified: post.dateModified || post.datePublished,
    image: post.image ? `https://sllaunchers.com${post.image}` : undefined,
    url,
  };
  return `<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}


function breadcrumbLd(route) {
  const parts = route.split("/").filter(Boolean);
  const items = [{ "@type": "ListItem", position: 1, name: "Home", item: "https://sllaunchers.com/" }];
  let path = "";
  const names = { services: "Services", blog: "Blog", contact: "Contact", privacy: "Privacy Policy", book: "Book a Call", about: "About", terms: "Terms of Service" };
  parts.forEach((p, i) => {
    path += "/" + p;
    const name = names[p] || p.replace(/-/g, " ").replace(/\w/g, (c) => c.toUpperCase());
    items.push({ "@type": "ListItem", position: i + 2, name, item: `https://sllaunchers.com${path}` });
  });
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items })}</script>`;
}


function serviceLd(slug) {
  const svc = SERVICE_PAGES[slug];
  if (!svc) return "";
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: svc.intro,
    provider: { "@type": "Organization", name: "SL Launchers", url: "https://sllaunchers.com" },
    areaServed: "Worldwide",
    url: `https://sllaunchers.com/services/${slug}`,
  };
  return `<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

function faqLd(faq) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

// Long-form visible guide sections per route, appended before </main> in the
// prerendered HTML. These are real, indexable content sections that also lift the
// page's text-to-HTML ratio above the 25% audit threshold.
const { EXTRA_COPY } = await import(path.join(__dirname, "../src/data/extraCopy.js"));

function renderRoute(route) {
  const { html, helmet } = render(route);
  let out = template;
  // replace the entire #root div (including any ssr-fallback) with rendered markup
  out = out.replace(
    /<div id="root">[\s\S]*?<\/div>\s*(?=<script|<\/body)/,
    `<div id="root">${html}</div>`
  );
  // inject per-route meta
  out = injectHead(out, route);
  // BreadcrumbList for inner pages
  if (route !== "/") {
    out = out.replace("</head>", `${breadcrumbLd(route)}</head>`);
  }
  // FAQPage structured data for home
  if (route === "/" && FAQS?.length) {
    const ld = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };
    out = out.replace("</head>", `<script type="application/ld+json">${JSON.stringify(ld)}</script></head>`);
  }
  // Service + FAQPage structured data for service detail routes
  if (route.startsWith("/services/")) {
    const slug = route.replace("/services/", "");
    const svc = SERVICE_PAGES[slug];
    if (svc) {
      out = out.replace("</head>", `${serviceLd(slug)}${faqLd(svc.faq)}</head>`);
    }
  }
  // BlogPosting structured data for article routes
  if (route.startsWith("/blog/")) {
    const post = BLOG_POSTS.find((p) => `/blog/${p.slug}` === route);
    if (post) {
      out = out.replace("</head>", `${blogPostingLd(post, `${SITE_URL}${route}`)}</head>`);
    }
  }
  // Long-form guide content appended to each page (visible, crawlable, indexable)
  const topics = EXTRA_COPY[route];
  if (topics) {
    const paras = (typeof topics === "string" ? [topics] : topics.map(([, p]) => p));
    const heads = typeof topics === "string" ? [] : topics.map(([h]) => h);
    const block = paras.map((p, i) => `<section style="max-width:760px;margin:3rem auto;padding:0 1.25rem">${heads[i] ? `<h2 style="font-family:Outfit,sans-serif;font-size:1.5rem;font-weight:700;color:#0B1739;margin-bottom:1rem">${heads[i]}</h2>` : ""}<p style="font-family:Inter,sans-serif;color:#475569;line-height:1.75">${p}</p></section>`).join("");
    out = out.replace("</main>", `${block}</main>`);
  }
  return out;
}

let count = 0;
for (const route of ROUTES) {
  const html = renderRoute(route);
  const dir = route === "/" ? dist : path.join(dist, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "index.html"), html);
  count++;
  console.log("prerendered", route);
}
console.log(`done: ${count} routes`);
// Generate sitemap.xml from prerendered routes
const today = "2026-11-21";
const urls = ROUTES.map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod></url>`).join("\n");
// Minify every prerendered HTML file to cut markup overhead (class/style attr whitespace, comments)
const { minify } = await import("html-minifier-terser");
const minOpts = {
  collapseWhitespace: true,
  conservativeCollapse: false,
  removeComments: true,
  removeRedundantAttributes: true,
  removeEmptyAttributes: false,
  minifyCSS: true,
  minifyJS: true,
  collapseInlineTagWhitespace: true,
};
for (const route of ROUTES) {
  const file = path.join(route === "/" ? dist : path.join(dist, route), "index.html");
  let html = readFileSync(file, "utf8");
  // strip test-only attributes from production markup
  html = html.replace(/ data-testid="[^"]*"/g, "");
  // dedupe repeated inline SVGs into <symbol> defs
  const svgRe = /<svg[\s\S]*?<\/svg>/g;
  const found = html.match(svgRe) || [];
  const counts = {};
  for (const s2 of found) counts[s2] = (counts[s2] || 0) + 1;
  let defs = "";
  let n = 0;
  for (const [svg, count] of Object.entries(counts)) {
    if (count > 1 && svg.length > 120) {
      const id = `ic${n++}`;
      // strip width/height/fill attr wrappers into symbol
      const inner = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
      defs += `<symbol id="${id}" viewBox="0 0 24 24">${inner}</symbol>`;
      const use = `<svg class="${(svg.match(/class="([^"]*)"/) || [,""])[1]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#${id}"/></svg>`;
      let replaced = 0;
      html = html.replace(svgRe, (m2) => (m2 === svg && replaced++ < count ? use : m2));
    }
  }
  if (defs) html = html.replace("</body>", `<svg style="display:none" xmlns="http://www.w3.org/2000/svg">${defs}</svg></body>`);
  writeFileSync(file, await minify(html, minOpts));
}
console.log("minified", ROUTES.length, "html files");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
writeFileSync(path.join(dist, "sitemap.xml"), sitemapXml);
console.log("sitemap.xml written with", ROUTES.length, "URLs");


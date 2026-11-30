// Build-time prerender: generates route-specific static HTML shells in dist/
// so no-JS crawlers get unique title/description/canonical and real text per page.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import path from "path";

const dist = new URL("../dist", import.meta.url).pathname;
const shell = readFileSync(path.join(dist, "index.html"), "utf8");

// Blog article data (kept in sync with src/data/content.js — read it live)
const { BLOG_POSTS } = await import("../src/data/content.js");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const SERVICES_NOSCRIPT = `
          <h1>Services — Web Development, AI, Blockchain &amp; Marketing</h1>
          <p>Full-stack growth services from SL Launchers: web design and software development, AI development and automation, blockchain, SEO, PPC and social media marketing — one accountable team serving clients worldwide.</p>
          <h2>Web Design &amp; Software Development</h2>
          <p>We design and engineer fast, responsive websites and custom web applications that turn visitors into customers — UI/UX design, landing pages, custom web apps, WordPress and Shopify builds, e-commerce storefronts, and ongoing maintenance and support.</p>
          <h2>AI Development &amp; Automation</h2>
          <p>We build AI into your product and operations — AI chatbots and assistants, custom LLM integrations, workflow and process automation, machine learning models, AI-powered analytics, and computer vision solutions that deliver measurable outcomes.</p>
          <h2>Blockchain Development</h2>
          <p>From smart contracts to full decentralised applications, we design, audit and launch blockchain products built for production — dApp development, token and Web3 platforms, smart contract audits, wallet and payment integration, and blockchain consulting.</p>
          <h2>Search Engine Optimization</h2>
          <p>We build high-ranking organic systems that scale your business — AI SEO (GEO and AEO), local SEO, technical SEO, on-page and off-page SEO, e-commerce SEO, and comprehensive SEO audits.</p>
          <h2>PPC &amp; Paid Advertising</h2>
          <p>We develop and refine Google, social and retargeting campaigns that reduce acquisition costs and scale revenue predictably — Google Ads management, Meta and social ads, retargeting funnels, high-converting landing pages, ad copy and creative, and performance reporting.</p>
          <h2>Social Media Marketing</h2>
          <p>We combine clear content strategy with AI-enhanced creative and active community management to grow your brand authority — social media management, content strategy, brand storytelling, AI-enhanced creative, community engagement, and brand authority building.</p>
          <p>Not sure which service is right for you? Tell us what you're trying to achieve and we'll identify the right mix for your goals and budget.</p>`;

const CONTACT_NOSCRIPT = `
          <h1>Contact SL Launchers — Start Your Project</h1>
          <p>Tell us about your project and we'll respond within one business day with clear next steps. Whether you need a new website, a custom application, AI automation, a blockchain platform or a growth campaign, the fastest way to start is a short conversation about where your business is heading.</p>
          <p>Every inquiry is read by a member of our team — not routed through a call centre. If your project isn't a good fit for us, we'll tell you honestly and point you in the right direction.</p>
          <h2>How to reach us</h2>
          <p>Email: info@sllaunchers.com · Phone and WhatsApp: +61 468 187 586 · Serving clients worldwide.</p>
          <p>You can also book a free 30-minute strategy call through our online calendar, or send a project inquiry through the contact form on this page.</p>
          <h2>What to include in your inquiry</h2>
          <p>The more context you share, the faster and more accurately we can respond. Helpful details include: what your business does and who your customers are; what you want to build or improve; any existing website, app or systems we should know about; your ideal timeline; and a rough budget range. If you're not sure about the technical details, that's completely fine — describe the outcome you want and we'll translate it into a plan.</p>
          <h2>What happens after you submit</h2>
          <p>Within one business day you'll hear back from us personally. Where it makes sense, we'll suggest a short discovery call to understand your goals in depth. After that, you'll receive a written summary of the recommended approach, a realistic timeline and a fixed-price proposal with scope and milestones agreed before any work begins. There's no obligation at any point.</p>
          <h2>Who we work with</h2>
          <p>We work with startups and founders building their first product, small and medium businesses modernising their digital presence, and larger companies that need an accountable engineering partner. Our clients span SaaS, e-commerce, healthcare, real estate, fintech, professional services and hospitality — across the USA and worldwide.</p>`;

const PRIVACY_NOSCRIPT = `
          <h1>Privacy Policy</h1>
          <p>Last updated: November 2026.</p>
          <h2>What we collect</h2>
          <p>When you contact us through our forms, we collect your name, email address, phone number, company name and the project details you choose to share. We use this only to respond to your inquiry and discuss potential work together.</p>
          <h2>How we use it</h2>
          <p>We use your details to reply to your message, prepare a proposal if you ask for one, and — only if you subscribe — send occasional updates about our services. We do not sell your information or share it with third parties for their marketing.</p>
          <h2>Analytics</h2>
          <p>We use privacy-respecting analytics to understand how visitors use the site — which pages are read and where visitors come from — so we can improve it. This collects aggregated usage information, not personal profiles.</p>
          <h2>Your choices</h2>
          <p>You can ask us at any time to see, correct or delete the information we hold about you. Contact us and we will respond promptly.</p>
          <h2>Contact</h2>
          <p>Questions about this policy or your data? Email us at info@sllaunchers.com.</p>
          <h2>How long we keep information</h2>
          <p>We keep inquiry details only for as long as they're needed to handle your request and any follow-up work. If we don't end up working together, you can ask us to delete your details at any time and we'll do so promptly. Project-related records are retained only as long as necessary for legal, accounting and contractual purposes.</p>
          <h2>Security</h2>
          <p>Access to the information you send us is limited to the team members who need it to respond to you. We use reputable, industry-standard service providers for hosting, email and analytics, and we review those arrangements regularly.</p>
          <h2>Cookies</h2>
          <p>This site uses a minimal set of cookies needed for analytics and session preferences. We do not use advertising trackers or cross-site profiling cookies. You can block cookies in your browser settings; the site's core content remains fully accessible without them.</p>
          <h2>Changes to this policy</h2>
          <p>If we update this policy, we'll post the revised version on this page with a new "last updated" date. Material changes will be highlighted clearly. We encourage you to check back occasionally.</p>`;

const BLOG_NOSCRIPT = `
          <h1>Blog — Insights on Software, AI, Blockchain &amp; Marketing</h1>
          <p>Strategic insights for digital growth from SL Launchers: industry trends, practical guides and what's next in software, AI, blockchain and digital marketing.</p>
          <h2>Featured: How AI Is Changing Software Development</h2>
          <p>From AI-assisted coding to automated testing and deployment, artificial intelligence is reshaping how modern software gets built — and what it means for your next project.</p>
          <h2>Latest articles</h2>
          <p>Blockchain Beyond Crypto: Real Business Use Cases — supply chains, digital identity and smart contracts, where blockchain actually delivers business value today.</p>
          <p>How to Choose the Right Software Development Partner — the questions to ask, the red flags to avoid, and how to protect your budget and timeline.</p>
          <p>SEO in the Age of AI Search: What Still Works — AI overviews are changing search; here's what still drives organic growth.</p>
          <p>PPC vs SEO: Where Should You Invest First? — a practical framework for deciding between paid and organic channels based on your stage and goals.</p>
          <h2>Why we write</h2>
          <p>We publish to share what we learn building software, AI systems and growth campaigns for real clients. Each article is written by the team, focused on practical decisions rather than theory: what to build first, what to avoid, and how to get the most from a limited budget. New pieces are added regularly.</p>
          <h2>Topics we cover</h2>
          <p>Software development and product engineering; applied AI, chatbots and workflow automation; blockchain, smart contracts and Web3; search engine optimisation including AI-era search; paid acquisition and conversion; and how to choose and work with a technical partner. If there's a topic you'd like us to cover, send us a note — reader questions often become our next article.</p>
          <p>Prefer a monthly digest? Subscribe with your email address and we'll send one practical email a month — no spam, unsubscribe any time.</p>`;

const BOOK_NOSCRIPT = `
          <h1>Book a Free Strategy Call</h1>
          <p>Pick a time that works for you. Book a free 30-minute strategy call with the SL Launchers team through our online calendar — a Google Meet link is included with every booking, so there's nothing to install and nothing to prepare.</p>
          <p>On the call we'll discuss your project goals, the right technical approach, realistic timelines and a fixed quote. There's no obligation — the first conversation is about understanding your business, not selling you something you don't need. If your project isn't a good fit for us, we'll tell you honestly and point you in the right direction.</p>
          <h2>What to expect</h2>
          <p>Come as you are — whether you have a detailed brief or just an idea. We typically cover: what you're trying to achieve and for whom; which of our services (web development, AI and automation, blockchain, SEO, paid advertising or social media) fit your goals; a realistic timeline and budget range; and clear next steps if you'd like to proceed.</p>
          <p>After the call you'll receive a short written summary and, where appropriate, a fixed-price proposal with scope and milestones agreed before any work begins.</p>
          <p>Prefer to write instead? Email info@sllaunchers.com or message us on WhatsApp at +61 468 187 586. SL Launchers serves clients worldwide across SaaS, e-commerce, healthcare, real estate, fintech, professional services and hospitality.</p>`;

const ROUTES = [
  {
    path: "/services",
    title: "Services — Web Development, AI, Blockchain & Marketing | SL Launchers",
    description:
      "Full-stack growth services from SL Launchers: web design & software development, AI development & automation, blockchain, SEO, PPC and social media marketing.",
    noscript: SERVICES_NOSCRIPT,
  },
  {
    path: "/contact",
    title: "Contact — Start Your Project | SL Launchers",
    description:
      "Tell SL Launchers about your project — web development, SEO, AI or blockchain — and we'll respond within one business day with clear next steps.",
    noscript: CONTACT_NOSCRIPT,
  },
  {
    path: "/privacy",
    title: "Privacy Policy | SL Launchers",
    description: "How SL Launchers collects, uses and protects your information when you contact us or use our website.",
    noscript: PRIVACY_NOSCRIPT,
  },
  {
    path: "/blog",
    title: "Blog — Insights on Software, AI, Blockchain & Marketing | SL Launchers",
    description:
      "Strategic insights for digital growth from SL Launchers: industry trends, practical guides and what's next in software, AI, blockchain and digital marketing.",
    noscript: BLOG_NOSCRIPT,
  },
  {
    path: "/book",
    title: "Book a Free Strategy Call | SL Launchers",
    description:
      "Pick a time that works for you — book a free 30-minute strategy call with SL Launchers. Google Meet link included with every booking.",
    noscript: BOOK_NOSCRIPT,
  },
];

function applyMeta(html, { path: routePath, title, description, noscript }) {
  const url = `https://sllaunchers.com${routePath}`;
  let out = html;
  // title
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  // description
  out = out.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${esc(description)}" />`
  );
  // canonical — replace if present, otherwise add after robots meta
  if (out.includes('rel="canonical"')) {
    out = out.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  } else {
    out = out.replace(
      /<meta name="robots" content="[^"]*" \/>/,
      (m) => `${m}\n        <link rel="canonical" href="${url}" />`
    );
  }
  // og / twitter
  out = out.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`);
  out = out.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`);
  out = out.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  out = out.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  out = out.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`);
  // fallback content — inject into #root (React replaces it on mount; crawlers read it)
  out = out.replace(
    /<div id="root"><div class="ssr-fallback"[\s\S]*?<\/div><\/div>/,
    `<div id="root"><div class="ssr-fallback" style="max-width:1200px;margin:0 auto;padding:6rem 1.25rem;font-family:Inter,sans-serif;color:#475569">${noscript}\n          </div></div>`
  );
  return out;
}

let count = 0;
for (const r of ROUTES) {
  const dir = path.join(dist, r.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "index.html"), applyMeta(shell, r));
  count++;
  console.log("prerendered", r.path);
}

// Blog article routes — full article text in noscript so crawlers get real content
for (const post of BLOG_POSTS) {
  const articleHtml =
    `\n          <h1>${esc(post.title)}</h1>` +
    `\n          <p><strong>${esc(post.category)}</strong> · ${esc(post.date)} · ${esc(post.readTime)}</p>` +
    post.content
      .map((b) => `\n          <h2>${esc(b.heading)}</h2>\n          <p>${esc(b.body)}</p>`)
      .join("") +
    `\n          <h2>About SL Launchers</h2>` +
    `\n          <p>SL Launchers is a software house serving clients worldwide. One senior team delivers web design and software development, AI development and automation, blockchain engineering, search engine optimisation, paid advertising and social media marketing — everything under one roof, so nothing gets lost between vendors.</p>` +
    `\n          <p>Ready to put this into practice? Book a free 30-minute strategy call, or tell us about your project through the contact form — we respond within one business day with clear next steps.</p>`;
  const r = {
    path: `/blog/${post.slug}`,
    title: `${post.title} | SL Launchers`,
    description: post.excerpt,
    noscript: articleHtml,
  };
  const dir = path.join(dist, r.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "index.html"), applyMeta(shell, r));
  count++;
  console.log("prerendered", r.path);
}
console.log(`done: ${count} routes`);

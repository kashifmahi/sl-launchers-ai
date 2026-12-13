// Route-level SEO metadata used by the SSR prerender script.
// Titles ≤60 chars, descriptions ≤155 chars.

export const SITE_URL = "https://sllaunchers.com";

export const SEO = {
  "/": {
    title: "SL Launchers — Software, AI & Blockchain for Business",
    description: "Websites, custom apps, AI automation and blockchain platforms. One accountable team serving clients worldwide.",
  },
  "/services": {
    title: "Services — Web Dev, AI & Marketing | SL Launchers",
    description: "Full-stack growth services: web design & software, AI automation, blockchain, SEO, PPC and social media marketing.",
  },
  "/blog": {
    title: "Blog — Software, AI, Blockchain & Marketing | SL Launchers",
    description: "Practical insights on software, AI, blockchain and digital marketing from the SL Launchers team.",
  },
  "/contact": {
    title: "Contact — Start Your Project | SL Launchers",
    description: "Tell us about your project — web dev, SEO, AI or blockchain. We respond within one business day.",
  },
  "/privacy": {
    title: "Privacy Policy — How We Protect Your Data | SL Launchers",
    description: "How SL Launchers collects, uses and protects your information when you contact us or use our website.",
  },
  "/book": {
    title: "Book a Free Strategy Call | SL Launchers",
    description: "Book a free 30-minute strategy call. Google Meet link included with every booking.",
  },
  "/about": {
    title: "About SL Launchers — Software, AI & Blockchain Studio",
    description: "One accountable team delivering websites, AI automation and blockchain products for clients worldwide.",
  },
  "/terms": {
    title: "Terms of Service | SL Launchers",
    description: "Terms and conditions for using the SL Launchers website and services.",
  },
  "/blog/how-ai-is-changing-software-development": {
    title: "AI in Software Development: 2026 Guide | SL Launchers",
    description: "From AI-assisted coding to automated testing, how artificial intelligence is reshaping modern software builds.",
  },
  "/blog/blockchain-beyond-crypto": {
    title: "Real Business Use Cases for Blockchain | SL Launchers",
    description: "Supply chains, digital identity, smart contracts — where blockchain actually delivers business value today.",
  },
  "/blog/choosing-web-development-partner": {
    title: "Choosing a Software Development Partner | SL Launchers",
    description: "The questions to ask, red flags to avoid, and how to protect your budget and timeline.",
  },
  "/blog/seo-in-the-age-of-ai-search": {
    title: "What Still Works in AI-Era SEO | SL Launchers",
    description: "AI overviews are changing search. Here's what still drives organic growth and what changed forever.",
  },
  "/blog/ppc-vs-seo-where-to-invest": {
    title: "PPC vs SEO: Budget Guide | SL Launchers",
    description: "A practical framework for deciding between paid and organic channels based on your stage and goals.",
  },
  "/services/web-development": {
    title: "Web Design & Software Development | SL Launchers",
    description: "Fast, conversion-focused websites and custom web applications. UI/UX, e-commerce, WordPress, ongoing support.",
  },
  "/services/ai-development": {
    title: "AI Development & Automation | SL Launchers",
    description: "AI chatbots, custom LLM integrations, workflow automation, machine learning and analytics for your business.",
  },
  "/services/blockchain-development": {
    title: "Blockchain Development | SL Launchers",
    description: "Smart contracts, dApps, token platforms and Web3 integrations designed, audited and shipped for production.",
  },
  "/services/seo": {
    title: "Search Engine Optimization | SL Launchers",
    description: "AI SEO, local SEO, technical SEO and e-commerce SEO that turn search visibility into qualified leads.",
  },
  "/services/ppc": {
    title: "PPC & Paid Advertising | SL Launchers",
    description: "Google Ads, Meta ads and retargeting funnels that reduce acquisition costs and scale revenue predictably.",
  },
  "/services/ecommerce-development": {
    title: "E-commerce Development & Amazon Services | SL Launchers",
    description: "Amazon VA services, product hunting, Shopify and WooCommerce store builds, custom stores and B2B e-commerce — built and run by a team that runs its own brands.",
  },
  "/services/social-media-marketing": {
    title: "Social Media Marketing | SL Launchers",
    description: "Content strategy, social media management and AI-enhanced creative that turn followers into customers.",
  },
};

export function seoFor(path) {
  return SEO[path] ?? {
    title: "SL Launchers — Software, AI & Blockchain",
    description: "Websites, custom apps, AI automation and blockchain platforms from one accountable team.",
  };
}

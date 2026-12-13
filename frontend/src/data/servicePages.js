// Rich per-service content for the six dedicated service pages.
// Each has a slug matching the URL, 500+ words of body copy, an FAQ and deliverables.

export const SERVICE_PAGES = {
  "web-development": {
    id: "web",
    slug: "web-development",
    title: "Web Design & Software Development",
    short: "Web Development",
    intro:
      "Your website is usually the first place a customer decides whether to trust you. We design and engineer fast, responsive websites and custom web applications that earn that trust in the first few seconds — then convert it into enquiries, bookings and sales.",
    sections: [
      {
        h: "Websites built to convert, not just to look good",
        p: "A website that wins awards but not customers is an expensive brochure. Every page we design starts with the action you want a visitor to take — call, book, buy, enquire — and works backwards from there. Layout, copy hierarchy, load speed and mobile experience are all engineered around that single goal.",
      },
      {
        h: "Custom web applications",
        p: "When off-the-shelf software stops fitting, we build the tool you actually need: customer portals, internal dashboards, booking systems, quoting tools and SaaS products. We handle the full stack — database design, API, front-end and hosting — so you get one accountable team from first sketch to launch day.",
      },
      {
        h: "E-commerce that scales",
        p: "We build and optimise Shopify, WooCommerce and custom storefronts focused on the two numbers that matter: conversion rate and average order value. That means clean product architecture, fast checkout, and integrations with the payment, shipping and inventory systems you already use.",
      },
      {
        h: "Ongoing maintenance and support",
        p: "A website is never finished. Our care plans cover security updates, performance monitoring, content changes and small improvements each month, so your site keeps getting better instead of slowly going stale.",
      },
      {
        h: "How we work",
        p: "We start with a short discovery call to understand your goals, audience and existing setup, then move to a fixed-scope proposal. Design and build happen in weekly sprints with a shared preview link, so you see progress as it happens rather than waiting for a big reveal. After launch we measure, refine and keep improving.",
      }
    ],
    deliverables: [
      "Custom website or web application, designed and built to your goals",
      "Mobile-first responsive design tested across devices",
      "Fast load times with optimised images and code",
      "CMS or admin panel so you can edit content yourself",
      "SEO-ready structure, metadata and sitemap from day one",
      "30 days of post-launch support included",
    ],
    faq: [
      {
        q: "How long does a website take to build?",
        a: "A focused marketing site typically takes 3–5 weeks; a custom web application usually runs 8–16 weeks depending on scope. You get a clear timeline after our discovery call.",
      },
      {
        q: "Do you use templates or build from scratch?",
        a: "Both, honestly. For brochure sites a customised theme is often the smart, budget-friendly choice. For applications and anything complex we build custom. We recommend whichever serves your goals, not whichever is easier for us.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Yes. We start with an audit of what's working and what isn't, then redesign around your existing content, SEO equity and integrations rather than starting from zero.",
      },
      {
        q: "Will I be able to update the site myself?",
        a: "Yes. Every site ships with a content management system and a short handover walkthrough, and our care plans are there if you'd rather we handled updates.",
      },
    ],
  },
  "ai-development": {
    id: "ai",
    slug: "ai-development",
    title: "AI Development & Automation",
    short: "AI Development",
    intro:
      "AI is only useful when it saves real time or makes real money. We build AI into your product and operations — chatbots, machine learning models and automation that deliver measurable outcomes, not demos.",
    sections: [
      {
        h: "AI chatbots and assistants",
        p: "Customer-facing assistants that answer questions, qualify leads and book appointments around the clock, trained on your own content and tone of voice. Internal assistants that help your team find information, draft documents and summarise meetings in seconds.",
      },
      {
        h: "Workflow and process automation",
        p: "Every business has hours of repetitive work hidden in inboxes, spreadsheets and copy-paste between systems. We map those workflows and automate them — document processing, data entry, approvals, notifications — so your team spends time on work that needs a human.",
      },
      {
        h: "Machine learning and prediction",
        p: "Demand forecasting, lead scoring, churn prediction and pricing models built on your own data. We focus on models you can actually act on, with clear reporting on accuracy and business impact.",
      },
      {
        h: "Custom LLM integrations",
        p: "We integrate large language models into your existing products and internal tools — search over your documents, content generation in your brand voice, and AI features your customers will actually use. All with sensible guardrails, cost controls and human review where it matters.",
      },
      {
        h: "How we deliver AI safely",
        p: "Every AI project starts with a clear use case and a baseline to measure against. We prototype quickly, test with real scenarios from your business, and only scale what proves value. Data handling, cost limits and human review are designed in from the start, not bolted on later.",
      },
      {
        h: "Getting started with AI",
        p: "We begin with a free discovery call to understand where AI could genuinely help, then prototype the highest-value use case first. You'll see a working demo within weeks, and we'll be honest about what's feasible with your data and budget.",
      }
    ],
    deliverables: [
      "AI chatbot trained on your content and deployed to your site or app",
      "Automated workflows connecting your existing tools",
      "Custom LLM integration with guardrails and cost controls",
      "Machine learning model with accuracy reporting",
      "Admin dashboard to monitor usage and performance",
      "Documentation and team training on handover",
    ],
    faq: [
      {
        q: "Do I need a lot of data to use AI?",
        a: "Not always. Many chatbot and automation projects work well with the documents and systems you already have. We assess feasibility honestly in the first call.",
      },
      {
        q: "How much does an AI project cost?",
        a: "A focused chatbot or automation typically starts in the low thousands; custom ML work depends on scope. You get a fixed quote after we understand the problem.",
      },
      {
        q: "Is my data safe with AI tools?",
        a: "Yes. We design for privacy: your data stays in your systems or with providers you approve, with clear data-handling terms. We never train public models on your private data.",
      },
      {
        q: "Can AI integrate with the software I already use?",
        a: "Almost always. We connect AI to your CRM, helpdesk, website, spreadsheets and internal tools through their APIs or, where needed, custom connectors.",
      },
      {
        q: "How do we get started with AI?",
        a: "We begin with a free discovery call to understand where AI could genuinely help your business, then prototype the highest-value use case first. You'll see a working demo within weeks, not months, and we'll be honest about what's feasible with your data and budget before any commitment.",
      },
    ],
  },
  "blockchain-development": {
    id: "blockchain",
    slug: "blockchain-development",
    title: "Blockchain Development",
    short: "Blockchain",
    intro:
      "Smart contracts, dApps and Web3 platforms designed, audited and launched by engineers who ship production software. We build blockchain products that work in the real world — and we'll tell you straight if you don't need one.",
    sections: [
      {
        h: "Smart contract development",
        p: "Smart contracts execute agreed logic automatically when conditions are met — releasing payment on delivery, distributing royalties, settling triggers. We write them to be correct, gas-efficient and easy to verify, because mistakes on-chain are permanent.",
      },
      {
        h: "Decentralised applications (dApps)",
        p: "Full dApps from smart contract to front-end: token platforms, marketplaces, voting and governance systems, and Web3 integrations for existing products. Built with the same engineering discipline as any production software.",
      },
      {
        h: "Smart contract audits",
        p: "Before money moves through a contract, it should be reviewed line by line. Our audits check for the common vulnerability classes, logic errors and edge cases, with a written report and remediation guidance.",
      },
      {
        h: "From idea to mainnet",
        p: "We begin with a technical specification covering contract logic, edge cases and upgrade paths, then build and test on a testnet before any real value is at stake. Deployment includes monitoring and a clear runbook, and we're available for the critical first weeks after launch.",
      },
    ],
    deliverables: [
      "Smart contracts written, tested and deployed to your chosen chain",
      "Full dApp with wallet connection and front-end",
      "Smart contract audit report with remediation guidance",
      "Token and Web3 platform architecture",
      "Wallet and payment integration",
      "Technical documentation and handover",
    ],
    faq: [
      {
        q: "Do I need blockchain for my project?",
        a: "Usually not. We'll tell you honestly after a short discovery call. Where it genuinely fits — shared records, automated agreements, digital credentials — we'll show you exactly why.",
      },
      {
        q: "Which blockchains do you build on?",
        a: "Ethereum and EVM-compatible chains (Polygon, BNB Chain, Arbitrum) cover most use cases. We recommend based on your users, costs and ecosystem, not fashion.",
      },
      {
        q: "How long does a smart contract take?",
        a: "A straightforward token or escrow contract takes 2–4 weeks including testing. A full dApp typically runs 8–14 weeks depending on scope.",
      },
      {
        q: "Can you audit a contract written by another team?",
        a: "Yes. Independent audits are a core part of our blockchain work, with a written findings report and a re-review after fixes.",
      },
      {
        q: "How do we get started with blockchain?",
        a: "Every project begins with a free consultation to determine whether blockchain genuinely fits your use case. If it does, we map the architecture, choose the right network, and give you a fixed-scope proposal with clear milestones. If it doesn't, we'll tell you and suggest a simpler conventional approach instead.",
      },
    ],
  },
  seo: {
    id: "seo",
    slug: "seo",
    title: "Search Engine Optimization",
    short: "SEO",
    intro:
      "Search is where buying decisions start. We build high-ranking organic systems that scale your business — from technical foundations to AI-era search visibility — measured in leads and revenue, not vanity rankings.",
    sections: [
      {
        h: "Technical SEO foundations",
        p: "Search engines can't rank what they can't read. We fix the fundamentals first: site speed, mobile experience, crawlability, structured data, canonical structure and indexation. Most sites we audit are losing rankings to fixable technical issues.",
      },
      {
        h: "Content that ranks and converts",
        p: "We research what your buyers actually search for, then create the pages that deserve to rank for it — service pages, guides and comparison content built around real questions, not keyword stuffing. Every page is written to be quoted by both Google and AI search engines.",
      },
      {
        h: "AI SEO (GEO & AEO)",
        p: "Search is answering, not just listing. AI overviews and answer engines increasingly quote sources directly. We structure your content, schema and authority signals so your business is the one these systems cite.",
      },
      {
        h: "Local and e-commerce SEO",
        p: "For local businesses we build the citations, reviews and location pages that win the map pack. For online stores we optimise category architecture, product schema and the long-tail searches that bring buyers, not just browsers.",
      },
      {
        h: "Getting started with SEO",
        p: "Every engagement begins with a free audit of your current search presence. We look at your rankings, your competitors and the technical health of your site, then give you an honest read on the opportunity and a prioritised plan. From there, most clients see meaningful movement within three to six months.",
      },
      {
        h: "Results you can expect",
        p: "More qualified visitors finding you in search, more of them becoming enquiries, and a clear monthly picture of what your investment is producing. SEO compounds — the rankings and authority you build now keep generating leads long after the work is done, unlike ads that stop the moment you stop paying.",
      }
    ],
    deliverables: [
      "Full technical SEO audit with prioritised fix list",
      "Keyword and competitor research for your market",
      "Optimised service and content pages",
      "Structured data and schema markup",
      "Local SEO: citations, reviews and map-pack optimisation",
      "Monthly reporting on rankings, traffic and leads",
    ],
    faq: [
      {
        q: "How long does SEO take to work?",
        a: "Expect meaningful movement in 3–6 months for most markets; competitive terms take longer. SEO compounds — the work done today keeps paying off next year. We set realistic expectations up front and report progress monthly, so you always know whether the strategy is working.",
      },
      {
        q: "Is SEO worth it with AI search taking over?",
        a: "More than ever. AI engines quote the same well-structured, authoritative content Google rewards. Businesses investing in real content now will own both channels.",
      },
      {
        q: "Do you guarantee #1 rankings?",
        a: "No honest agency does. We guarantee the work: technical excellence, quality content and transparent reporting. Rankings follow.",
      },
      {
        q: "What's included in an SEO audit?",
        a: "Technical health, content gaps, backlink profile, local presence and AI-search readiness — delivered as a prioritised action list, not a 60-page document nobody reads.",
      },
    ],
  },
  ppc: {
    id: "ppc",
    slug: "ppc",
    title: "PPC & Paid Advertising",
    short: "PPC",
    intro:
      "Paid advertising buys attention today and data you keep forever. We develop and refine Google, social and retargeting campaigns that reduce acquisition costs and scale revenue predictably.",
    sections: [
      {
        h: "Google Ads management",
        p: "Search, Shopping and Performance Max campaigns built around profitable keywords, not just traffic. We structure accounts for clear measurement: every ad group tied to an offer, every offer tied to a landing page, every conversion tracked.",
      },
      {
        h: "Meta and social advertising",
        p: "Facebook, Instagram and LinkedIn campaigns for demand generation and retargeting. We test creative systematically — hooks, formats, audiences — and scale what proves itself rather than guessing.",
      },
      {
        h: "Landing pages that convert",
        p: "The best ad in the world loses money on a weak page. We build fast, focused landing pages matched to each campaign's intent, with clear offers and friction-free forms. Small conversion-rate gains here beat big budget increases.",
      },
      {
        h: "Measurement you can trust",
        p: "Every campaign reports on cost per lead and cost per sale, not impressions. We set up proper conversion tracking from day one so budget decisions are made on real numbers.",
      },
      {
        h: "Getting started with PPC",
        p: "We begin with a review of your goals, budget and any existing campaigns, then recommend a starting structure and a realistic cost-per-lead target. Most campaigns are live within two weeks, with clear reporting from day one.",
      },
      {
        h: "Results you can expect",
        p: "A predictable flow of leads at a known cost, with full transparency on where every dollar goes. You'll see which keywords, ads and audiences actually convert, so budget goes to what works. Most clients see a positive return within the first few months once campaigns are dialled in.",
      },
      {
        h: "Results you can expect",
        p: "A predictable flow of leads at a known cost, with full transparency on where every dollar goes. You'll see which keywords, ads and audiences actually convert, so budget goes to what works. Most clients see a positive return within the first few months.",
      }
    ],
    deliverables: [
      "Google Ads account setup or restructure",
      "Meta and social ad campaigns with creative testing",
      "High-converting landing pages per campaign",
      "Conversion tracking and analytics setup",
      "Retargeting funnels across platforms",
      "Monthly performance reports with clear recommendations",
    ],
    faq: [
      {
        q: "How much should I budget for ads?",
        a: "Enough to get statistically useful data — typically from a modest monthly test budget upward. We recommend a starting point based on your market and goals in the first call. Most clients start with a focused test budget, prove the return, then scale with confidence.",
      },
      {
        q: "How quickly do PPC campaigns produce results?",
        a: "Traffic starts immediately; reliable cost-per-lead figures usually take 2–4 weeks of testing and refinement.",
      },
      {
        q: "PPC or SEO — which first?",
        a: "Usually PPC for speed while SEO builds for durability. The ad data tells us which keywords actually convert, making the SEO investment smarter.",
      },
      {
        q: "Do you take over existing ad accounts?",
        a: "Yes. We audit what's working, fix tracking, restructure waste, and keep the history and learnings already in your account.",
      },
    ],
  },
  "social-media-marketing": {
    id: "smm",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Social Media",
    intro:
      "Followers are nice; customers are better. We combine clear content strategy with AI-enhanced creative and active community management to grow brand authority that turns into enquiries.",
    sections: [
      {
        h: "Content strategy",
        p: "Random posting gets random results. We build a content calendar around your buyers' questions and your business goals — educational content that builds trust, proof content that shows results, and offer content that converts attention into action.",
      },
      {
        h: "Social media management",
        p: "Consistent, on-brand presence without eating your week. We handle scheduling, posting, community replies and engagement across the platforms where your customers actually are, keeping your voice consistent.",
      },
      {
        h: "AI-enhanced creative",
        p: "We use AI to multiply output — repurposing long content into posts, generating variations for testing, drafting first versions — then apply human judgement to keep everything accurate and on-brand.",
      },
      {
        h: "Building authority that converts",
        p: "Authority is the shortest path to trust. We help founders and teams show up consistently with real expertise, turning a social following into a pipeline of warm enquiries.",
      },
      {
        h: "How we keep it consistent",
        p: "We agree a monthly calendar in advance, so you always know what's being published and why. Content goes through your approval before it goes live, and we review performance together each month to double down on what resonates with your audience. Your dedicated strategist reviews performance weekly and adjusts creative, audience targeting and budget allocation based on what the data actually shows rather than assumptions. Monthly reports translate impressions, engagement and conversions into plain business language so you always understand what your investment delivers and where the next opportunity sits.",
      },
      {
        h: "Getting started with social",
        p: "We start by understanding your brand voice, your audience and your goals, then build a 30-day content plan for your approval. Once you're happy, we handle the rest while you focus on running your business.",
      },
      {
        h: "Results you can expect",
        p: "A consistent, professional presence that builds trust with your audience, more profile visits and enquiries over time, and a content engine that keeps working even when you're busy running the business. Social becomes an asset, not a chore.",
      }
    ],
    deliverables: [
      "Monthly content calendar aligned to your goals",
      "Scheduled posting across your chosen platforms",
      "Community management and engagement",
      "AI-assisted content production with human editing",
      "Brand voice and visual guidelines",
      "Monthly reporting on reach, engagement and leads",
    ],
    faq: [
      {
        q: "Which platforms should my business be on?",
        a: "Wherever your customers spend time — usually one or two, done well, beats five done badly. We'll recommend based on your audience, not trends, and focus effort where it'll actually move the needle for your business.",
      },
      {
        q: "How much content do you produce per month?",
        a: "Typically 12–20 posts depending on the plan, plus repurposed variations. Quality and consistency matter more than volume.",
      },
      {
        q: "Do you create the visuals too?",
        a: "Yes. Graphics, short videos and carousels are included, produced to your brand guidelines.",
      },
      {
        q: "How do you measure social media success?",
        a: "Reach and engagement matter, but we report on what pays: profile visits, enquiries and leads attributed to social.",
      },
      {
        q: "How do we get started with social media?",
        a: "We start by understanding your brand voice, your audience and your goals, then build a 30-day content plan for your approval. Once you're happy, we handle the rest — creating, scheduling, posting and engaging — while you focus on running your business. Monthly reviews keep the strategy aligned with what's actually working.",
      },
    ],
  },
  "ecommerce-development": {
    id: "ecommerce",
    slug: "ecommerce-development",
    title: "E-commerce Development & Growth",
    short: "E-commerce",
    intro:
      "Selling online is a system, not a storefront. We build and run e-commerce businesses end to end — Amazon, Shopify, WooCommerce and custom stores, plus the B2B platforms that move volume — with a team that runs its own brands on the same platforms we build for clients.",
    sections: [
      {
        h: "Amazon virtual assistant services",
        p: "Running an Amazon store well takes daily attention most owners don't have. Our Amazon virtual assistant service handles the operational load: product listing creation and optimisation, keyword and attribute updates, account and store management support, order and inventory coordination, and keeping your listings compliant so you stay selling.",
      },
      {
        h: "Amazon product hunting & research",
        p: "The difference between a product that sells and one that sits is research done before you commit. Our product hunting service analyses demand, competition, margins and seasonality to shortlist products worth launching — so you invest in inventory with evidence, not a hunch.",
      },
      {
        h: "Shopify store setup, design & management",
        p: "We build Shopify stores designed to convert from day one: clean product architecture, fast themes, trustworthy checkout and the apps that actually earn their subscription. After launch we manage and optimise the store — new products, promotions, conversion improvements and ongoing maintenance.",
      },
      {
        h: "WooCommerce & custom stores",
        p: "When you need more control than a hosted platform gives, we build WooCommerce and fully custom storefronts: bespoke catalogues, complex pricing and shipping rules, subscriptions, and integrations with the payment, inventory and fulfilment systems you already run.",
      },
      {
        h: "B2B e-commerce solutions",
        p: "Selling to businesses is different: negotiated pricing, bulk ordering, account hierarchies, credit terms and repeat-purchase workflows. We build B2B e-commerce platforms with the quoting, approval and reordering features wholesale buyers expect.",
      },
    ],
    deliverables: [
      "Store setup and configuration on your platform of choice",
      "Product listing creation and optimisation (Amazon and your store)",
      "Conversion-focused design and checkout",
      "Payment, shipping and inventory integrations",
      "Product research report for Amazon launches",
      "Ongoing management and optimisation plan",
    ],
    faq: [
      {
        q: "What does an Amazon virtual assistant do?",
        a: "An Amazon VA handles the day-to-day running of your store: creating and optimising listings, managing account and store tasks, updating keywords and attributes, and keeping everything compliant. It frees you to focus on sourcing and strategy instead of admin.",
      },
      {
        q: "How does Amazon product hunting work?",
        a: "We analyse demand, competition, margins and seasonality across categories, then shortlist products with a realistic path to profitability. You get a research report with the data behind each recommendation before you commit to inventory.",
      },
      {
        q: "Do you build on Shopify or WooCommerce?",
        a: "Both. Shopify is usually the faster, lower-maintenance choice; WooCommerce or a custom build makes sense when you need deeper control over pricing, shipping or integrations. We recommend based on your catalogue and how you fulfil, not on what's easiest for us.",
      },
      {
        q: "Can you manage my store after launch?",
        a: "Yes. Many clients hand over day-to-day management — adding products, running promotions, updating content and optimising conversion — so the store keeps improving rather than going stale.",
      },
      {
        q: "Do you build B2B / wholesale stores?",
        a: "Yes. We build B2B e-commerce with the features wholesale buyers need: negotiated and tiered pricing, bulk ordering, account hierarchies and fast reordering.",
      },
    ],
  },
};

export const SERVICE_SLUGS = Object.keys(SERVICE_PAGES);

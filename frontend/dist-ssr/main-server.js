import * as React$1 from "react";
import React, { useEffect, useState } from "react";
import { renderToString } from "react-dom/server";
import { Link, NavLink, Navigate, Route, Routes, StaticRouter, useLocation, useParams, useSearchParams } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { useTheme } from "next-themes";
import { Toaster, toast } from "sonner";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, Boxes, BrainCircuit, Briefcase, Building2, CalendarCheck, Check, CheckCircle2, ChevronDown, Clock, Code2, ExternalLink, Globe2, HeartPulse, Hotel, Loader2, Mail, MapPin, Megaphone, Menu, MessageCircle, Phone, Search, ShieldCheck, ShoppingCart, Sparkles, Target, Video, Wrench, X } from "lucide-react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, useReducedMotion } from "framer-motion";
import axios from "axios";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
// src/components/ui/sonner.jsx
var Toaster$1 = ({ ...props }) => {
	const { theme = "system" } = useTheme();
	return /* @__PURE__ */ jsx(Toaster, {
		theme,
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
// src/lib/utils.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
// src/components/ui/button.jsx
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = React$1.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ jsx(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
// src/data/content.js
var BOOKING_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1lxv6hrl6aG89eNemwPLNFXY9MCpS-gvt7IW6EfQB8_MjA6QLrXuLkbDTL3UmdO9q3DDsTPZgK";
var CONTACT = {
	email: "info@sllaunchers.com",
	phone: "+61 468 187 586",
	whatsapp: "61468187586",
	location: "Serving clients worldwide"
};
var SERVICES = [
	{
		id: "web",
		icon: Code2,
		title: "Web Design & Software Development",
		tagline: "Websites and applications engineered as commercial assets.",
		description: "We design and engineer fast, responsive websites and custom web applications that turn visitors into customers.",
		items: [
			"UI/UX Design",
			"Landing Pages & Marketing Sites",
			"Custom Web Applications",
			"WordPress & Shopify Builds",
			"E-commerce Storefronts",
			"Maintenance & Support"
		]
	},
	{
		id: "ai",
		icon: BrainCircuit,
		title: "AI Development & Automation",
		tagline: "Practical AI that cuts costs and opens new revenue.",
		description: "We build AI into your product and operations — chatbots, machine learning models and automation that deliver measurable outcomes.",
		items: [
			"AI Chatbots & Assistants",
			"Custom LLM Integrations",
			"Workflow & Process Automation",
			"Machine Learning Models",
			"AI-Powered Analytics",
			"Computer Vision Solutions"
		]
	},
	{
		id: "blockchain",
		icon: Boxes,
		title: "Blockchain Development",
		tagline: "Decentralised products, designed and shipped properly.",
		description: "From smart contracts to full decentralised applications, we design, audit and launch blockchain products built for production.",
		items: [
			"Smart Contract Development",
			"dApp Development",
			"Token & Web3 Platforms",
			"Smart Contract Audits",
			"Wallet & Payment Integration",
			"Blockchain Consulting"
		]
	},
	{
		id: "seo",
		icon: Search,
		title: "Search Engine Optimization",
		tagline: "Own the search results your buyers actually use.",
		description: "We build high-ranking organic systems that scale your business — from technical foundations to AI-era search visibility.",
		items: [
			"AI SEO (GEO & AEO)",
			"Local SEO",
			"Technical SEO",
			"On-Page & Off-Page SEO",
			"E-commerce SEO",
			"SEO Audits"
		]
	},
	{
		id: "ppc",
		icon: Target,
		title: "PPC & Paid Advertising",
		tagline: "Predictable growth from every advertising dollar.",
		description: "We develop and refine Google, social and retargeting campaigns that reduce acquisition costs and scale revenue predictably.",
		items: [
			"Google Ads Management",
			"Meta & Social Ads",
			"Retargeting Funnels",
			"High-Converting Landing Pages",
			"Ad Copy & Creative",
			"Performance Reporting"
		]
	},
	{
		id: "ecommerce",
		icon: ShoppingCart,
		title: "E-commerce Development & Growth",
		tagline: "Amazon, Shopify and custom stores that actually sell.",
		description: "Amazon VA services, product research, Shopify and WooCommerce builds, custom stores and B2B e-commerce — built and run by a team that runs its own brands.",
		items: [
			"Amazon Virtual Assistant Services",
			"Amazon Product Hunting & Research",
			"Shopify Store Setup & Management",
			"WooCommerce & Custom Stores",
			"B2B E-commerce Solutions",
			"Conversion Optimisation"
		]
	},
	{
		id: "smm",
		icon: Megaphone,
		title: "Social Media Marketing",
		tagline: "Content strategies that turn followers into customers.",
		description: "We combine clear content strategy with AI-enhanced creative and active community management to grow your brand authority.",
		items: [
			"Social Media Management",
			"Content Strategy",
			"Brand Storytelling",
			"AI-Enhanced Creative",
			"Community Engagement",
			"Brand Authority Building"
		]
	}
];
var PROCESS = [
	{
		step: "01",
		title: "Discovery Call",
		description: "We learn your business, customers, competitors and goals to identify your biggest growth levers."
	},
	{
		step: "02",
		title: "Strategy & Roadmap",
		description: "We audit your current setup and deliver a clear plan - scope, timeline and the fastest path to results."
	},
	{
		step: "03",
		title: "Build & Launch",
		description: "Our team designs, develops and deploys in coordinated sprints, keeping you updated at every stage."
	},
	{
		step: "04",
		title: "Scale & Optimise",
		description: "We measure real data, refine continuously and report transparently so growth never plateaus."
	}
];
var WHY_US = [
	{
		title: "Everything Under One Roof",
		description: "Software, marketing, AI and blockchain from one accountable team — no juggling multiple agencies."
	},
	{
		title: "Blockchain & AI Expertise",
		description: "We design and ship smart contracts, ML models and automation — delivered by one senior team."
	},
	{
		title: "Transparent Reporting",
		description: "Clear communication and honest reporting from day one. You always know what we did and what it delivered."
	},
	{
		title: "Customised Plans",
		description: "Every business is unique. We craft strategies around your goals, budget and market — never templates."
	},
	{
		title: "Focused on Results",
		description: "Every piece of work is tied to a measurable goal agreed up front, so you can see exactly what it delivered."
	},
	{
		title: "Built for Long-Term Growth",
		description: "Quick wins that also form the foundation for durable, compounding digital growth."
	}
];
var INDUSTRIES = [
	{
		icon: Building2,
		name: "Property & Construction",
		detail: "Listing portals, project showcases and lead pipelines for high-value deals.",
		service: "web"
	},
	{
		icon: HeartPulse,
		name: "Healthcare & Wellness",
		detail: "Booking funnels, patient portals and privacy-conscious enquiry handling.",
		service: "web"
	},
	{
		icon: Briefcase,
		name: "Professional & B2B Services",
		detail: "Authority content, SEO and client portals that win bigger contracts.",
		service: "seo"
	},
	{
		icon: Wrench,
		name: "Home & Trade Services",
		detail: "Local SEO and call-ready landing pages that keep the diary full.",
		service: "seo"
	},
	{
		icon: Hotel,
		name: "Hospitality & Leisure",
		detail: "Direct-booking sites and paid campaigns that cut commission fees.",
		service: "ppc"
	},
	{
		icon: ShoppingCart,
		name: "Retail & E-commerce",
		detail: "Fast Shopify and custom stores with AI-powered product discovery.",
		service: "web"
	}
];
var TECH_STACK = [
	"React",
	"Next.js",
	"Node.js",
	"Python",
	"TypeScript",
	"OpenAI",
	"Claude",
	"LangChain",
	"Solidity",
	"Ethereum",
	"Solana",
	"Polygon",
	"Shopify",
	"WordPress",
	"AWS",
	"Google Cloud",
	"PostgreSQL",
	"MongoDB",
	"Google Ads",
	"Meta Ads"
];
var ENGAGEMENTS = [
	{
		name: "Fixed-Scope Project",
		best: "Best for websites, MVPs and one-off builds",
		points: [
			"Scope, timeline and price agreed before work starts",
			"Milestone-based delivery and sign-off",
			"Launch support and handover documentation"
		]
	},
	{
		name: "Dedicated Product Team",
		best: "Best for funded startups and ongoing products",
		points: [
			"Designers, engineers and a lead who know your product",
			"Two-week sprints with demos you can see",
			"Scale the team up or down as you grow"
		],
		highlight: true
	},
	{
		name: "Monthly Growth Retainer",
		best: "Best for SEO, PPC and social media",
		points: [
			"A clear monthly plan tied to your targets",
			"Plain-English reports on what moved and why",
			"No long lock-in contracts"
		]
	}
];
var FAQS = [
	{
		q: "How much does a project cost?",
		a: "It depends on scope. After a short discovery call we send a fixed quote with a clear breakdown, so you know the full cost before anything starts. There's no charge for the first conversation."
	},
	{
		q: "How long does it take to build a website or app?",
		a: "A marketing website typically takes a few weeks; a custom web application or MVP usually runs a few months. You get a realistic timeline in your proposal, with milestones you can track."
	},
	{
		q: "Do you work with clients outside your time zone?",
		a: "Yes. We work with clients worldwide and schedule calls in your business hours. Day-to-day updates happen over email, WhatsApp or your preferred project tool."
	},
	{
		q: "Do I own the code and designs?",
		a: "Yes. Once the project is paid for, the source code, designs and accounts are yours. We hand everything over with documentation."
	},
	{
		q: "Do I actually need AI or blockchain?",
		a: "Often you don't, and we'll say so. We recommend AI or blockchain only where it saves real time or money, or opens new revenue. Otherwise a well-built conventional system is faster and cheaper."
	},
	{
		q: "What happens after launch?",
		a: "We offer maintenance, hosting support and growth retainers for SEO, ads and social, so the people who built your product can keep improving it."
	}
];
var BLOG_POSTS = [
	{
		slug: "how-ai-is-changing-software-development",
		category: "AI Development",
		title: "How AI Is Changing Software Development in 2026",
		excerpt: "From AI-assisted coding to automated testing and deployment, artificial intelligence is reshaping how modern software gets built — and what it means for your next project.",
		date: "Jan 2026",
		readTime: "8 min read",
		image: "/sl-hero.webp",
		imageAlt: "AI circuit brain illustration",
		author: "SL Launchers Team",
		datePublished: "2026-01-08",
		dateModified: "2026-01-08",
		serviceSlug: "ai-development",
		serviceName: "AI Development & Automation",
		relatedPosts: ["seo-in-the-age-of-ai-search", "choosing-web-development-partner"],
		featured: true,
		content: [
			{
				heading: "AI is now part of the development workflow",
				body: "A few years ago, AI in software development meant autocomplete on a good day. Today it touches every stage of the build. Developers use AI pair-programmers to draft boilerplate, generate test cases, review pull requests and explain unfamiliar code. The result is not fewer engineers — it's engineers spending their time on architecture, business logic and the parts of a system that genuinely need human judgement."
			},
			{
				heading: "Faster prototyping changes how products get scoped",
				body: "The biggest commercial impact is speed at the start of a project. A working prototype that once took six weeks can now be on a founder's desk in days. That changes the conversation: instead of paying to discover what a product should be, clients validate the idea early and invest the budget in the version that survives contact with real users."
			},
			{
				heading: "Quality assurance is getting a second set of eyes",
				body: "AI-driven testing tools generate edge cases humans rarely think to write, and they never get tired of running them. Combined with a disciplined review process, they catch regressions earlier and make continuous deployment safer for teams of any size."
			},
			{
				heading: "What this means for your next project",
				body: "AI does not replace a good development partner — it amplifies one. The teams worth hiring are the ones using these tools to deliver faster without cutting corners on architecture, security or testing. When you evaluate a software house, ask how they use AI in their workflow. A clear, specific answer tells you a great deal about how your project will run."
			},
			{
				heading: "Choosing the right AI tools for your team",
				body: "Not every AI tool fits every workflow. The teams seeing the biggest gains are the ones that match the tool to the task: pair-programmers for boilerplate and refactoring, retrieval-augmented systems for internal documentation, and specialised models for domain-specific work like medical imaging or legal review. A short pilot with clear success metrics tells you more than any vendor demo."
			},
			{
				heading: "Security and quality still need human judgement",
				body: "AI-generated code passes review surprisingly often — including the bugs. Good teams treat AI output the way they treat a junior developer's first draft: useful, fast, and always reviewed. Static analysis, security scanning and a disciplined pull-request process remain non-negotiable, and the time saved on drafting should be reinvested in exactly those checks."
			},
			{
				heading: "The business case is compounding, not instant",
				body: "The first AI-assisted sprint rarely looks faster — the team is learning new habits. The compounding effect arrives around the third month: faster onboarding for new hires, shorter feedback loops, and a codebase that's easier to change. Businesses that plan for that ramp, rather than expecting instant returns, are the ones that actually capture the value."
			}
		]
	},
	{
		slug: "blockchain-beyond-crypto",
		category: "Blockchain",
		title: "Blockchain Beyond Crypto: Real Business Use Cases",
		excerpt: "Supply chains, digital identity, smart contracts — where blockchain actually delivers measurable business value today.",
		date: "Jan 2026",
		readTime: "7 min read",
		image: "/sl-blockchain.webp",
		imageAlt: "Connected blockchain blocks",
		author: "SL Launchers Team",
		datePublished: "2026-01-08",
		dateModified: "2026-01-08",
		serviceSlug: "blockchain-development",
		serviceName: "Blockchain Development",
		relatedPosts: ["choosing-web-development-partner", "seo-in-the-age-of-ai-search"],
		featured: false,
		content: [
			{
				heading: "Blockchain is a tool, not a trend",
				body: "Strip away the speculation and a blockchain is simply a shared, tamper-evident record that no single party controls. That property is genuinely useful in a small number of situations — and those situations are where real products are being built."
			},
			{
				heading: "Supply chain transparency",
				body: "When goods pass through many hands, everyone wants to trust the record of where they've been. Blockchain lets producers, shippers and retailers write to one shared ledger, so provenance claims can be verified rather than taken on faith. Food safety and pharmaceutical tracking are the strongest examples in production today."
			},
			{
				heading: "Smart contracts for automated agreements",
				body: "A smart contract executes agreed logic automatically when conditions are met — releasing payment on delivery, distributing royalties, or settling insurance triggers. They remove manual reconciliation between parties who don't fully trust each other, which is exactly where paperwork and disputes used to live."
			},
			{
				heading: "Digital identity and credentials",
				body: "Verifiable credentials let people prove qualifications, licences or membership without calling the issuer every time. Universities, certifying bodies and governments are piloting systems where the holder controls their own verified record."
			},
			{
				heading: "Should your business use it?",
				body: "Ask one question: do multiple parties need to share a record none of them should control alone? If yes, blockchain may be the right foundation. If no, a conventional database will almost always serve you better — faster, cheaper and simpler. A good technology partner will tell you which side of that line you're on before a line of code is written."
			},
			{
				heading: "Where blockchain genuinely fits",
				body: "The honest filter is simple: do multiple organisations need to share a record that none of them should control alone? Supply-chain provenance, cross-company settlements, verifiable credentials and royalty distribution pass that test. A customer list, a product catalogue or an internal workflow almost never does — a conventional database will be faster, cheaper and easier to maintain."
			},
			{
				heading: "What a production build actually involves",
				body: "Beyond the contract itself, a real deployment needs key management, monitoring, upgrade paths and a plan for when something goes wrong. We treat the smart contract as perhaps a third of the work: the rest is the application around it — the interface your users touch, the backend services that feed it data, and the runbook your team follows after launch."
			},
			{
				heading: "Regulation is a design input, not an afterthought",
				body: "Rules around tokens, custody and data residency vary by jurisdiction and change often. A good blockchain partner raises these questions in the first workshop, not after the contract is written. Designing for compliance from the start is dramatically cheaper than retrofitting it — and in some cases it determines whether the product can launch at all."
			}
		]
	},
	{
		slug: "choosing-web-development-partner",
		category: "Web Solutions",
		title: "How to Choose the Right Software Development Partner",
		excerpt: "The questions to ask, the red flags to avoid, and how to protect your budget and timeline.",
		date: "Dec 2025",
		readTime: "7 min read",
		image: "/sl-office.webp",
		imageAlt: "Team collaborating in a software office",
		author: "SL Launchers Team",
		datePublished: "2026-01-08",
		dateModified: "2026-01-08",
		serviceSlug: "web-development",
		serviceName: "Web Design & Software Development",
		relatedPosts: ["ppc-vs-seo-where-to-invest", "blockchain-beyond-crypto"],
		featured: false,
		content: [
			{
				heading: "Start with outcomes, not features",
				body: "Before you talk to any agency, write down what success looks like in business terms: more qualified leads, a product launch by a date, hours saved on a manual process. Partners who ask about these outcomes first are the ones who build software that pays for itself."
			},
			{
				heading: "Questions worth asking",
				body: "Ask who will actually work on your project and meet them. Ask how they handle a requirement that changes mid-build — because one always does. Ask what happens after launch: who maintains it, how updates are priced, and how quickly they respond when something breaks."
			},
			{
				heading: "Red flags to walk away from",
				body: "Be cautious of quotes given before anyone has asked about your business, timelines with no discovery phase, and proposals that are all design and no engineering plan. The cheapest quote is rarely the cheapest project — rebuilds cost far more than doing it properly once."
			},
			{
				heading: "The value of one accountable team",
				body: "Splitting strategy, development and marketing across three vendors means three sets of handovers and nobody owning the result. A single team that designs, builds and promotes your product keeps accountability in one place — and one place is where problems get solved fastest."
			},
			{
				heading: "Questions that reveal how a team really works",
				body: "Ask to see a recent project's repository history, not just the finished site. Ask who will actually write your code and whether you'll speak to them directly. Ask how they handle a missed deadline — the honest answer includes a process, not a promise. The way a team answers uncomfortable questions tells you far more than their portfolio does."
			},
			{
				heading: "The cheapest quote is usually the most expensive project",
				body: "Low bids hide costs in change requests, missed edge cases and code nobody else can maintain. A realistic proposal breaks down discovery, design, build, testing and launch as separate line items with assumptions stated plainly. If two quotes differ by a factor of three, the difference is almost never efficiency — it's what one of them quietly left out."
			},
			{
				heading: "Plan for the relationship after launch",
				body: "Websites are living systems: dependencies need updates, content needs refreshing, and analytics should inform the next iteration. Before you sign, understand what support looks like in month seven — response times, maintenance windows and who picks up the phone. A partner who plans for the long term will raise this before you do."
			}
		]
	},
	{
		slug: "seo-in-the-age-of-ai-search",
		category: "SEO",
		title: "SEO in the Age of AI Search: What Still Works",
		excerpt: "AI overviews are changing search. Here's what still drives organic growth — and what has changed for good.",
		date: "Dec 2025",
		readTime: "7 min read",
		image: "/sl-hero.webp",
		imageAlt: "Abstract AI search concept",
		author: "SL Launchers Team",
		datePublished: "2026-01-08",
		dateModified: "2026-01-08",
		serviceSlug: "seo",
		serviceName: "Search Engine Optimization",
		relatedPosts: ["how-ai-is-changing-software-development", "ppc-vs-seo-where-to-invest"],
		featured: false,
		content: [
			{
				heading: "Search is answering, not just listing",
				body: "AI-powered search increasingly answers questions directly on the results page. That means fewer clicks for shallow content — and more value for content that gives the search engines something worth quoting."
			},
			{
				heading: "What still works",
				body: "The fundamentals have not moved. A technically sound, fast website. Content that answers real customer questions better than anyone else. Genuine authority signals — mentions, links and reviews from the real world. None of that has been replaced; it has simply become the price of entry."
			},
			{
				heading: "What has changed",
				body: "Thin pages written to target a keyword no longer earn their keep. AI engines favour clear, well-structured, demonstrably experienced content — case studies, original data, real expertise. Structured data matters more too, because machines cite what they can parse."
			},
			{
				heading: "Where to focus next",
				body: "Invest in fewer, better pages that genuinely help your buyers, and make sure your technical foundations — speed, mobile experience, structured markup — let both Google and the AI engines read them clearly. The businesses that win the next few years of search will be the ones AI tools trust enough to quote."
			},
			{
				heading: "Technical foundations still decide who gets seen",
				body: "AI answer engines and traditional crawlers share the same basic needs: fast pages, clean structure, readable content and clear signals about what each page covers. Sites that skip the fundamentals — slow load times, broken internal linking, missing structured data — are invisible to both. The technology changed; the groundwork didn't."
			},
			{
				heading: "Content that earns citations, not just clicks",
				body: "AI search engines quote sources they trust: pages with original data, clear expertise and specific answers to specific questions. Thin listicles and keyword-stuffed pages are losing ground to genuinely useful content — detailed guides, honest comparisons and first-hand experience. The brands winning in AI search are the ones writing for readers first."
			},
			{
				heading: "Measure pipeline, not positions",
				body: "Rankings are a means to an end. The metrics that matter are qualified organic traffic, conversion rate from that traffic, and revenue attributed to search. A page that ranks fifth but converts twice as well as the page ranking first is the more valuable asset. Build your reporting around business outcomes and the strategy follows naturally."
			}
		]
	},
	{
		slug: "ppc-vs-seo-where-to-invest",
		category: "PPC",
		title: "PPC vs SEO: Where Should You Invest First?",
		excerpt: "A practical framework for deciding between paid and organic channels based on your stage and goals.",
		date: "Nov 2025",
		readTime: "7 min read",
		image: "/sl-blockchain.webp",
		imageAlt: "Analytics and growth concept",
		author: "SL Launchers Team",
		datePublished: "2026-01-08",
		dateModified: "2026-01-08",
		serviceSlug: "ppc",
		serviceName: "PPC & Paid Advertising",
		relatedPosts: ["seo-in-the-age-of-ai-search", "choosing-web-development-partner"],
		featured: false,
		content: [
			{
				heading: "The honest trade-off",
				body: "Paid ads buy attention today; SEO earns it over months. Neither is universally better — the right choice depends on how quickly you need results and how durable you need them to be."
			},
			{
				heading: "When PPC comes first",
				body: "Choose paid advertising when you're launching something new, entering a market, or validating an offer. Ads give you immediate traffic and, just as valuable, immediate data: which messages convert, which audiences respond, what a lead actually costs."
			},
			{
				heading: "When SEO takes the lead",
				body: "Choose organic search when you're playing a longer game. Rankings compound: the page that wins today keeps working next year without a daily media bill. For established businesses with proven offers, SEO usually delivers the lowest cost per acquisition over time."
			},
			{
				heading: "Most businesses need both",
				body: "In practice the channels reinforce each other. PPC data tells you which keywords convert, so your SEO targets the right ones; organic rankings reduce what you must spend on ads. A sensible plan usually starts paid for speed while building organic for durability — then rebalances as the organic engine takes hold."
			},
			{
				heading: "When paid search makes sense first",
				body: "PPC earns its keep when you need results now: a new product launch, a seasonal window, or a market you haven't entered before. It's also the fastest way to learn which messages convert — the ad copy and landing pages that win in paid search become the blueprint for your organic content. Treat early campaigns as paid research, not just lead generation."
			},
			{
				heading: "When SEO compounds into an advantage",
				body: "Organic search rewards patience. A well-built content and technical foundation keeps delivering traffic long after the work is done, and the cost per lead falls every month. Businesses that invest consistently for twelve months typically find organic becomes their cheapest acquisition channel — but only if the foundations were right from the start."
			},
			{
				heading: "The strongest strategies run both together",
				body: "Paid and organic search answer different questions. PPC tells you what converts; SEO builds the asset that captures that demand at scale. Running both covers the full funnel: ads capture high-intent buyers today while content builds authority for tomorrow. The data from each channel makes the other one smarter — which is why separating them into silos wastes budget."
			}
		]
	}
];
// src/components/Navbar.jsx
var links = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/services",
		label: "Services"
	},
	{
		to: "/#industries",
		label: "Industries"
	},
	{
		to: "/blog",
		label: "Blog"
	},
	{
		to: "/about",
		label: "About"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function Navbar() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const location = useLocation();
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	useEffect(() => {
		setOpen(false);
	}, [location.pathname]);
	return /* @__PURE__ */ jsxs("header", {
		"data-testid": "navbar",
		className: `fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 border-b ${scrolled || open ? "bg-[#060B1D]/85 backdrop-blur-xl border-white/10 shadow-lg shadow-black/20" : "bg-transparent border-transparent"}`,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "max-w-[1200px] mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4",
			children: [
				/* @__PURE__ */ jsx(Link, {
					to: "/",
					className: "flex items-center shrink-0",
					"data-testid": "logo-link",
					"aria-label": "SL Launchers home",
					children: /* @__PURE__ */ jsx("img", {
						src: "/sl-logo-t-mobile.png",
						srcSet: "/sl-logo-t-mobile.png 600w, /sl-logo-t.webp 1974w",
						sizes: "(max-width: 640px) 600px, 1974px",
						alt: "SL Launchers",
						className: "h-10 sm:h-12 w-auto",
						width: "1974",
						height: "655"
					})
				}),
				/* @__PURE__ */ jsx("nav", {
					className: "hidden md:flex items-center gap-1",
					"data-testid": "nav-links",
					"aria-label": "Main navigation",
					children: links.map((l) => /* @__PURE__ */ jsx(NavLink, {
						to: l.to,
						end: l.to === "/",
						"data-testid": `nav-${l.label.toLowerCase()}`,
						className: ({ isActive }) => `px-4 py-2.5 rounded-md text-sm font-medium transition-colors duration-200 ${isActive && !l.to.includes("#") ? "text-white bg-white/10" : "text-slate-300 hover:text-white hover:bg-white/5"}`,
						children: l.label
					}, l.to))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "hidden md:flex items-center gap-4",
					children: [/* @__PURE__ */ jsxs("a", {
						href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
						className: "hidden lg:flex text-sm text-slate-300 hover:text-white transition-colors duration-200 items-center gap-2",
						"data-testid": "nav-phone-link",
						children: [
							/* @__PURE__ */ jsx(Phone, { className: "w-4 h-4" }),
							" ",
							CONTACT.phone
						]
					}), /* @__PURE__ */ jsx(Button, {
						asChild: true,
						className: "rounded-full bg-blue-600 hover:bg-blue-500 text-white min-h-11 px-5 shadow-lg shadow-blue-600/30",
						"data-testid": "nav-cta-button",
						children: /* @__PURE__ */ jsx(Link, {
							to: "/book",
							children: "Book a Call"
						})
					})]
				}),
				/* @__PURE__ */ jsx("button", {
					className: "md:hidden text-white p-2.5 min-w-11 min-h-11 flex items-center justify-center",
					onClick: () => setOpen(!open),
					"aria-label": open ? "Close menu" : "Open menu",
					"aria-expanded": open,
					"data-testid": "mobile-menu-toggle",
					children: open ? /* @__PURE__ */ jsx(X, { className: "w-6 h-6" }) : /* @__PURE__ */ jsx(Menu, { className: "w-6 h-6" })
				})
			]
		}), open && /* @__PURE__ */ jsxs("div", {
			className: "md:hidden border-t border-white/10 bg-[#060B1D] px-5 py-4 flex flex-col gap-1",
			"data-testid": "mobile-menu",
			children: [links.map((l) => /* @__PURE__ */ jsx(NavLink, {
				to: l.to,
				end: l.to === "/",
				"data-testid": `mobile-nav-${l.label.toLowerCase()}`,
				className: ({ isActive }) => `px-4 py-3.5 rounded-md text-sm font-medium transition-colors duration-200 min-h-11 flex items-center ${isActive && !l.to.includes("#") ? "text-white bg-white/10" : "text-slate-300"}`,
				children: l.label
			}, l.to)), /* @__PURE__ */ jsx(Button, {
				asChild: true,
				className: "mt-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white min-h-11",
				"data-testid": "mobile-nav-cta-button",
				children: /* @__PURE__ */ jsx(Link, {
					to: "/book",
					children: "Book a Call"
				})
			})]
		})]
	});
}
// src/data/servicePages.js
var SERVICE_PAGES = {
	"web-development": {
		id: "web",
		slug: "web-development",
		title: "Web Design & Software Development",
		short: "Web Development",
		intro: "Your website is usually the first place a customer decides whether to trust you. We design and engineer fast, responsive websites and custom web applications that earn that trust in the first few seconds — then convert it into enquiries, bookings and sales.",
		sections: [
			{
				h: "Websites built to convert, not just to look good",
				p: "A website that wins awards but not customers is an expensive brochure. Every page we design starts with the action you want a visitor to take — call, book, buy, enquire — and works backwards from there. Layout, copy hierarchy, load speed and mobile experience are all engineered around that single goal."
			},
			{
				h: "Custom web applications",
				p: "When off-the-shelf software stops fitting, we build the tool you actually need: customer portals, internal dashboards, booking systems, quoting tools and SaaS products. We handle the full stack — database design, API, front-end and hosting — so you get one accountable team from first sketch to launch day."
			},
			{
				h: "E-commerce that scales",
				p: "We build and optimise Shopify, WooCommerce and custom storefronts focused on the two numbers that matter: conversion rate and average order value. That means clean product architecture, fast checkout, and integrations with the payment, shipping and inventory systems you already use."
			},
			{
				h: "Ongoing maintenance and support",
				p: "A website is never finished. Our care plans cover security updates, performance monitoring, content changes and small improvements each month, so your site keeps getting better instead of slowly going stale."
			},
			{
				h: "How we work",
				p: "We start with a short discovery call to understand your goals, audience and existing setup, then move to a fixed-scope proposal. Design and build happen in weekly sprints with a shared preview link, so you see progress as it happens rather than waiting for a big reveal. After launch we measure, refine and keep improving."
			}
		],
		deliverables: [
			"Custom website or web application, designed and built to your goals",
			"Mobile-first responsive design tested across devices",
			"Fast load times with optimised images and code",
			"CMS or admin panel so you can edit content yourself",
			"SEO-ready structure, metadata and sitemap from day one",
			"30 days of post-launch support included"
		],
		faq: [
			{
				q: "How long does a website take to build?",
				a: "A focused marketing site typically takes 3–5 weeks; a custom web application usually runs 8–16 weeks depending on scope. You get a clear timeline after our discovery call."
			},
			{
				q: "Do you use templates or build from scratch?",
				a: "Both, honestly. For brochure sites a customised theme is often the smart, budget-friendly choice. For applications and anything complex we build custom. We recommend whichever serves your goals, not whichever is easier for us."
			},
			{
				q: "Can you redesign my existing website?",
				a: "Yes. We start with an audit of what's working and what isn't, then redesign around your existing content, SEO equity and integrations rather than starting from zero."
			},
			{
				q: "Will I be able to update the site myself?",
				a: "Yes. Every site ships with a content management system and a short handover walkthrough, and our care plans are there if you'd rather we handled updates."
			}
		]
	},
	"ai-development": {
		id: "ai",
		slug: "ai-development",
		title: "AI Development & Automation",
		short: "AI Development",
		intro: "AI is only useful when it saves real time or makes real money. We build AI into your product and operations — chatbots, machine learning models and automation that deliver measurable outcomes, not demos.",
		sections: [
			{
				h: "AI chatbots and assistants",
				p: "Customer-facing assistants that answer questions, qualify leads and book appointments around the clock, trained on your own content and tone of voice. Internal assistants that help your team find information, draft documents and summarise meetings in seconds."
			},
			{
				h: "Workflow and process automation",
				p: "Every business has hours of repetitive work hidden in inboxes, spreadsheets and copy-paste between systems. We map those workflows and automate them — document processing, data entry, approvals, notifications — so your team spends time on work that needs a human."
			},
			{
				h: "Machine learning and prediction",
				p: "Demand forecasting, lead scoring, churn prediction and pricing models built on your own data. We focus on models you can actually act on, with clear reporting on accuracy and business impact."
			},
			{
				h: "Custom LLM integrations",
				p: "We integrate large language models into your existing products and internal tools — search over your documents, content generation in your brand voice, and AI features your customers will actually use. All with sensible guardrails, cost controls and human review where it matters."
			},
			{
				h: "How we deliver AI safely",
				p: "Every AI project starts with a clear use case and a baseline to measure against. We prototype quickly, test with real scenarios from your business, and only scale what proves value. Data handling, cost limits and human review are designed in from the start, not bolted on later."
			},
			{
				h: "Getting started with AI",
				p: "We begin with a free discovery call to understand where AI could genuinely help, then prototype the highest-value use case first. You'll see a working demo within weeks, and we'll be honest about what's feasible with your data and budget."
			}
		],
		deliverables: [
			"AI chatbot trained on your content and deployed to your site or app",
			"Automated workflows connecting your existing tools",
			"Custom LLM integration with guardrails and cost controls",
			"Machine learning model with accuracy reporting",
			"Admin dashboard to monitor usage and performance",
			"Documentation and team training on handover"
		],
		faq: [
			{
				q: "Do I need a lot of data to use AI?",
				a: "Not always. Many chatbot and automation projects work well with the documents and systems you already have. We assess feasibility honestly in the first call."
			},
			{
				q: "How much does an AI project cost?",
				a: "A focused chatbot or automation typically starts in the low thousands; custom ML work depends on scope. You get a fixed quote after we understand the problem."
			},
			{
				q: "Is my data safe with AI tools?",
				a: "Yes. We design for privacy: your data stays in your systems or with providers you approve, with clear data-handling terms. We never train public models on your private data."
			},
			{
				q: "Can AI integrate with the software I already use?",
				a: "Almost always. We connect AI to your CRM, helpdesk, website, spreadsheets and internal tools through their APIs or, where needed, custom connectors."
			},
			{
				q: "How do we get started with AI?",
				a: "We begin with a free discovery call to understand where AI could genuinely help your business, then prototype the highest-value use case first. You'll see a working demo within weeks, not months, and we'll be honest about what's feasible with your data and budget before any commitment."
			}
		]
	},
	"blockchain-development": {
		id: "blockchain",
		slug: "blockchain-development",
		title: "Blockchain Development",
		short: "Blockchain",
		intro: "Smart contracts, dApps and Web3 platforms designed, audited and launched by engineers who ship production software. We build blockchain products that work in the real world — and we'll tell you straight if you don't need one.",
		sections: [
			{
				h: "Smart contract development",
				p: "Smart contracts execute agreed logic automatically when conditions are met — releasing payment on delivery, distributing royalties, settling triggers. We write them to be correct, gas-efficient and easy to verify, because mistakes on-chain are permanent."
			},
			{
				h: "Decentralised applications (dApps)",
				p: "Full dApps from smart contract to front-end: token platforms, marketplaces, voting and governance systems, and Web3 integrations for existing products. Built with the same engineering discipline as any production software."
			},
			{
				h: "Smart contract audits",
				p: "Before money moves through a contract, it should be reviewed line by line. Our audits check for the common vulnerability classes, logic errors and edge cases, with a written report and remediation guidance."
			},
			{
				h: "From idea to mainnet",
				p: "We begin with a technical specification covering contract logic, edge cases and upgrade paths, then build and test on a testnet before any real value is at stake. Deployment includes monitoring and a clear runbook, and we're available for the critical first weeks after launch."
			}
		],
		deliverables: [
			"Smart contracts written, tested and deployed to your chosen chain",
			"Full dApp with wallet connection and front-end",
			"Smart contract audit report with remediation guidance",
			"Token and Web3 platform architecture",
			"Wallet and payment integration",
			"Technical documentation and handover"
		],
		faq: [
			{
				q: "Do I need blockchain for my project?",
				a: "Usually not. We'll tell you honestly after a short discovery call. Where it genuinely fits — shared records, automated agreements, digital credentials — we'll show you exactly why."
			},
			{
				q: "Which blockchains do you build on?",
				a: "Ethereum and EVM-compatible chains (Polygon, BNB Chain, Arbitrum) cover most use cases. We recommend based on your users, costs and ecosystem, not fashion."
			},
			{
				q: "How long does a smart contract take?",
				a: "A straightforward token or escrow contract takes 2–4 weeks including testing. A full dApp typically runs 8–14 weeks depending on scope."
			},
			{
				q: "Can you audit a contract written by another team?",
				a: "Yes. Independent audits are a core part of our blockchain work, with a written findings report and a re-review after fixes."
			},
			{
				q: "How do we get started with blockchain?",
				a: "Every project begins with a free consultation to determine whether blockchain genuinely fits your use case. If it does, we map the architecture, choose the right network, and give you a fixed-scope proposal with clear milestones. If it doesn't, we'll tell you and suggest a simpler conventional approach instead."
			}
		]
	},
	seo: {
		id: "seo",
		slug: "seo",
		title: "Search Engine Optimization",
		short: "SEO",
		intro: "Search is where buying decisions start. We build high-ranking organic systems that scale your business — from technical foundations to AI-era search visibility — measured in leads and revenue, not vanity rankings.",
		sections: [
			{
				h: "Technical SEO foundations",
				p: "Search engines can't rank what they can't read. We fix the fundamentals first: site speed, mobile experience, crawlability, structured data, canonical structure and indexation. Most sites we audit are losing rankings to fixable technical issues."
			},
			{
				h: "Content that ranks and converts",
				p: "We research what your buyers actually search for, then create the pages that deserve to rank for it — service pages, guides and comparison content built around real questions, not keyword stuffing. Every page is written to be quoted by both Google and AI search engines."
			},
			{
				h: "AI SEO (GEO & AEO)",
				p: "Search is answering, not just listing. AI overviews and answer engines increasingly quote sources directly. We structure your content, schema and authority signals so your business is the one these systems cite."
			},
			{
				h: "Local and e-commerce SEO",
				p: "For local businesses we build the citations, reviews and location pages that win the map pack. For online stores we optimise category architecture, product schema and the long-tail searches that bring buyers, not just browsers."
			},
			{
				h: "Getting started with SEO",
				p: "Every engagement begins with a free audit of your current search presence. We look at your rankings, your competitors and the technical health of your site, then give you an honest read on the opportunity and a prioritised plan. From there, most clients see meaningful movement within three to six months."
			},
			{
				h: "Results you can expect",
				p: "More qualified visitors finding you in search, more of them becoming enquiries, and a clear monthly picture of what your investment is producing. SEO compounds — the rankings and authority you build now keep generating leads long after the work is done, unlike ads that stop the moment you stop paying."
			}
		],
		deliverables: [
			"Full technical SEO audit with prioritised fix list",
			"Keyword and competitor research for your market",
			"Optimised service and content pages",
			"Structured data and schema markup",
			"Local SEO: citations, reviews and map-pack optimisation",
			"Monthly reporting on rankings, traffic and leads"
		],
		faq: [
			{
				q: "How long does SEO take to work?",
				a: "Expect meaningful movement in 3–6 months for most markets; competitive terms take longer. SEO compounds — the work done today keeps paying off next year. We set realistic expectations up front and report progress monthly, so you always know whether the strategy is working."
			},
			{
				q: "Is SEO worth it with AI search taking over?",
				a: "More than ever. AI engines quote the same well-structured, authoritative content Google rewards. Businesses investing in real content now will own both channels."
			},
			{
				q: "Do you guarantee #1 rankings?",
				a: "No honest agency does. We guarantee the work: technical excellence, quality content and transparent reporting. Rankings follow."
			},
			{
				q: "What's included in an SEO audit?",
				a: "Technical health, content gaps, backlink profile, local presence and AI-search readiness — delivered as a prioritised action list, not a 60-page document nobody reads."
			}
		]
	},
	ppc: {
		id: "ppc",
		slug: "ppc",
		title: "PPC & Paid Advertising",
		short: "PPC",
		intro: "Paid advertising buys attention today and data you keep forever. We develop and refine Google, social and retargeting campaigns that reduce acquisition costs and scale revenue predictably.",
		sections: [
			{
				h: "Google Ads management",
				p: "Search, Shopping and Performance Max campaigns built around profitable keywords, not just traffic. We structure accounts for clear measurement: every ad group tied to an offer, every offer tied to a landing page, every conversion tracked."
			},
			{
				h: "Meta and social advertising",
				p: "Facebook, Instagram and LinkedIn campaigns for demand generation and retargeting. We test creative systematically — hooks, formats, audiences — and scale what proves itself rather than guessing."
			},
			{
				h: "Landing pages that convert",
				p: "The best ad in the world loses money on a weak page. We build fast, focused landing pages matched to each campaign's intent, with clear offers and friction-free forms. Small conversion-rate gains here beat big budget increases."
			},
			{
				h: "Measurement you can trust",
				p: "Every campaign reports on cost per lead and cost per sale, not impressions. We set up proper conversion tracking from day one so budget decisions are made on real numbers."
			},
			{
				h: "Getting started with PPC",
				p: "We begin with a review of your goals, budget and any existing campaigns, then recommend a starting structure and a realistic cost-per-lead target. Most campaigns are live within two weeks, with clear reporting from day one."
			},
			{
				h: "Results you can expect",
				p: "A predictable flow of leads at a known cost, with full transparency on where every dollar goes. You'll see which keywords, ads and audiences actually convert, so budget goes to what works. Most clients see a positive return within the first few months once campaigns are dialled in."
			},
			{
				h: "Results you can expect",
				p: "A predictable flow of leads at a known cost, with full transparency on where every dollar goes. You'll see which keywords, ads and audiences actually convert, so budget goes to what works. Most clients see a positive return within the first few months."
			}
		],
		deliverables: [
			"Google Ads account setup or restructure",
			"Meta and social ad campaigns with creative testing",
			"High-converting landing pages per campaign",
			"Conversion tracking and analytics setup",
			"Retargeting funnels across platforms",
			"Monthly performance reports with clear recommendations"
		],
		faq: [
			{
				q: "How much should I budget for ads?",
				a: "Enough to get statistically useful data — typically from a modest monthly test budget upward. We recommend a starting point based on your market and goals in the first call. Most clients start with a focused test budget, prove the return, then scale with confidence."
			},
			{
				q: "How quickly do PPC campaigns produce results?",
				a: "Traffic starts immediately; reliable cost-per-lead figures usually take 2–4 weeks of testing and refinement."
			},
			{
				q: "PPC or SEO — which first?",
				a: "Usually PPC for speed while SEO builds for durability. The ad data tells us which keywords actually convert, making the SEO investment smarter."
			},
			{
				q: "Do you take over existing ad accounts?",
				a: "Yes. We audit what's working, fix tracking, restructure waste, and keep the history and learnings already in your account."
			}
		]
	},
	"social-media-marketing": {
		id: "smm",
		slug: "social-media-marketing",
		title: "Social Media Marketing",
		short: "Social Media",
		intro: "Followers are nice; customers are better. We combine clear content strategy with AI-enhanced creative and active community management to grow brand authority that turns into enquiries.",
		sections: [
			{
				h: "Content strategy",
				p: "Random posting gets random results. We build a content calendar around your buyers' questions and your business goals — educational content that builds trust, proof content that shows results, and offer content that converts attention into action."
			},
			{
				h: "Social media management",
				p: "Consistent, on-brand presence without eating your week. We handle scheduling, posting, community replies and engagement across the platforms where your customers actually are, keeping your voice consistent."
			},
			{
				h: "AI-enhanced creative",
				p: "We use AI to multiply output — repurposing long content into posts, generating variations for testing, drafting first versions — then apply human judgement to keep everything accurate and on-brand."
			},
			{
				h: "Building authority that converts",
				p: "Authority is the shortest path to trust. We help founders and teams show up consistently with real expertise, turning a social following into a pipeline of warm enquiries."
			},
			{
				h: "How we keep it consistent",
				p: "We agree a monthly calendar in advance, so you always know what's being published and why. Content goes through your approval before it goes live, and we review performance together each month to double down on what resonates with your audience. Your dedicated strategist reviews performance weekly and adjusts creative, audience targeting and budget allocation based on what the data actually shows rather than assumptions. Monthly reports translate impressions, engagement and conversions into plain business language so you always understand what your investment delivers and where the next opportunity sits."
			},
			{
				h: "Getting started with social",
				p: "We start by understanding your brand voice, your audience and your goals, then build a 30-day content plan for your approval. Once you're happy, we handle the rest while you focus on running your business."
			},
			{
				h: "Results you can expect",
				p: "A consistent, professional presence that builds trust with your audience, more profile visits and enquiries over time, and a content engine that keeps working even when you're busy running the business. Social becomes an asset, not a chore."
			}
		],
		deliverables: [
			"Monthly content calendar aligned to your goals",
			"Scheduled posting across your chosen platforms",
			"Community management and engagement",
			"AI-assisted content production with human editing",
			"Brand voice and visual guidelines",
			"Monthly reporting on reach, engagement and leads"
		],
		faq: [
			{
				q: "Which platforms should my business be on?",
				a: "Wherever your customers spend time — usually one or two, done well, beats five done badly. We'll recommend based on your audience, not trends, and focus effort where it'll actually move the needle for your business."
			},
			{
				q: "How much content do you produce per month?",
				a: "Typically 12–20 posts depending on the plan, plus repurposed variations. Quality and consistency matter more than volume."
			},
			{
				q: "Do you create the visuals too?",
				a: "Yes. Graphics, short videos and carousels are included, produced to your brand guidelines."
			},
			{
				q: "How do you measure social media success?",
				a: "Reach and engagement matter, but we report on what pays: profile visits, enquiries and leads attributed to social."
			},
			{
				q: "How do we get started with social media?",
				a: "We start by understanding your brand voice, your audience and your goals, then build a 30-day content plan for your approval. Once you're happy, we handle the rest — creating, scheduling, posting and engaging — while you focus on running your business. Monthly reviews keep the strategy aligned with what's actually working."
			}
		]
	},
	"ecommerce-development": {
		id: "ecommerce",
		slug: "ecommerce-development",
		title: "E-commerce Development & Growth",
		short: "E-commerce",
		intro: "Selling online is a system, not a storefront. We build and run e-commerce businesses end to end — Amazon, Shopify, WooCommerce and custom stores, plus the B2B platforms that move volume — with a team that runs its own brands on the same platforms we build for clients.",
		sections: [
			{
				h: "Amazon virtual assistant services",
				p: "Running an Amazon store well takes daily attention most owners don't have. Our Amazon virtual assistant service handles the operational load: product listing creation and optimisation, keyword and attribute updates, account and store management support, order and inventory coordination, and keeping your listings compliant so you stay selling."
			},
			{
				h: "Amazon product hunting & research",
				p: "The difference between a product that sells and one that sits is research done before you commit. Our product hunting service analyses demand, competition, margins and seasonality to shortlist products worth launching — so you invest in inventory with evidence, not a hunch."
			},
			{
				h: "Shopify store setup, design & management",
				p: "We build Shopify stores designed to convert from day one: clean product architecture, fast themes, trustworthy checkout and the apps that actually earn their subscription. After launch we manage and optimise the store — new products, promotions, conversion improvements and ongoing maintenance."
			},
			{
				h: "WooCommerce & custom stores",
				p: "When you need more control than a hosted platform gives, we build WooCommerce and fully custom storefronts: bespoke catalogues, complex pricing and shipping rules, subscriptions, and integrations with the payment, inventory and fulfilment systems you already run."
			},
			{
				h: "B2B e-commerce solutions",
				p: "Selling to businesses is different: negotiated pricing, bulk ordering, account hierarchies, credit terms and repeat-purchase workflows. We build B2B e-commerce platforms with the quoting, approval and reordering features wholesale buyers expect."
			}
		],
		deliverables: [
			"Store setup and configuration on your platform of choice",
			"Product listing creation and optimisation (Amazon and your store)",
			"Conversion-focused design and checkout",
			"Payment, shipping and inventory integrations",
			"Product research report for Amazon launches",
			"Ongoing management and optimisation plan"
		],
		faq: [
			{
				q: "What does an Amazon virtual assistant do?",
				a: "An Amazon VA handles the day-to-day running of your store: creating and optimising listings, managing account and store tasks, updating keywords and attributes, and keeping everything compliant. It frees you to focus on sourcing and strategy instead of admin."
			},
			{
				q: "How does Amazon product hunting work?",
				a: "We analyse demand, competition, margins and seasonality across categories, then shortlist products with a realistic path to profitability. You get a research report with the data behind each recommendation before you commit to inventory."
			},
			{
				q: "Do you build on Shopify or WooCommerce?",
				a: "Both. Shopify is usually the faster, lower-maintenance choice; WooCommerce or a custom build makes sense when you need deeper control over pricing, shipping or integrations. We recommend based on your catalogue and how you fulfil, not on what's easiest for us."
			},
			{
				q: "Can you manage my store after launch?",
				a: "Yes. Many clients hand over day-to-day management — adding products, running promotions, updating content and optimising conversion — so the store keeps improving rather than going stale."
			},
			{
				q: "Do you build B2B / wholesale stores?",
				a: "Yes. We build B2B e-commerce with the features wholesale buyers need: negotiated and tiered pricing, bulk ordering, account hierarchies and fast reordering."
			}
		]
	}
};
Object.keys(SERVICE_PAGES);
// src/components/Footer.jsx
var SLUG_FOR$2 = {
	web: "web-development",
	ai: "ai-development",
	blockchain: "blockchain-development",
	seo: "seo",
	ppc: "ppc",
	smm: "social-media-marketing",
	ecommerce: "ecommerce-development"
};
function Footer() {
	return /* @__PURE__ */ jsxs("footer", {
		className: "bg-[#060B1D] text-white border-t border-white/10",
		"data-testid": "footer",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "max-w-[1200px] mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Link, {
					to: "/",
					className: "flex items-center",
					"data-testid": "footer-logo",
					"aria-label": "SL Launchers home",
					children: /* @__PURE__ */ jsx("img", {
						src: "/sl-logo-t-mobile.png",
						srcSet: "/sl-logo-t-mobile.png 600w, /sl-logo-t.png 1974w",
						sizes: "(max-width: 640px) 220px, 300px",
						alt: "SL Launchers",
						loading: "lazy",
						className: "h-14 w-auto",
						width: "600",
						height: "199"
					})
				}), /* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-400 mt-5 leading-relaxed",
					children: "Websites, custom applications, AI automation and blockchain platforms — one accountable team serving clients worldwide."
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
					className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4",
					children: "Services"
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-2.5",
					children: SERVICES.map((s) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
						to: `/services/${SLUG_FOR$2[s.id]}`,
						className: "text-sm text-slate-400 hover:text-white transition-colors duration-200",
						"data-testid": `footer-service-${s.id}`,
						children: s.title
					}) }, s.id))
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
					className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4",
					children: "Company"
				}), /* @__PURE__ */ jsxs("ul", {
					className: "space-y-2.5",
					children: [
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/",
							className: "text-sm text-slate-400 hover:text-white transition-colors duration-200",
							"data-testid": "footer-home",
							children: "Home"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/services",
							className: "text-sm text-slate-400 hover:text-white transition-colors duration-200",
							"data-testid": "footer-services",
							children: "Services"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/blog",
							className: "text-sm text-slate-400 hover:text-white transition-colors duration-200",
							"data-testid": "footer-blog",
							children: "Blog"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/contact",
							className: "text-sm text-slate-400 hover:text-white transition-colors duration-200",
							"data-testid": "footer-contact",
							children: "Contact"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/about",
							className: "text-sm text-slate-400 hover:text-white transition-colors duration-200",
							"data-testid": "footer-about",
							children: "About"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/privacy",
							className: "text-sm text-slate-400 hover:text-white transition-colors duration-200",
							"data-testid": "footer-privacy",
							children: "Privacy Policy"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/terms",
							className: "text-sm text-slate-400 hover:text-white transition-colors duration-200",
							"data-testid": "footer-terms",
							children: "Terms of Service"
						}) })
					]
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
					className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4",
					children: "Get in Touch"
				}), /* @__PURE__ */ jsxs("ul", {
					className: "space-y-3 text-sm text-slate-400",
					children: [
						/* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 text-cyan-300 shrink-0" }), /* @__PURE__ */ jsx("a", {
								href: `mailto:${CONTACT.email}`,
								className: "hover:text-white transition-colors duration-200",
								"data-testid": "footer-email",
								children: CONTACT.email
							})]
						}),
						/* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ jsx(Phone, { className: "w-4 h-4 text-cyan-300 shrink-0" }), /* @__PURE__ */ jsx("a", {
								href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
								className: "hover:text-white transition-colors duration-200",
								"data-testid": "footer-phone",
								children: CONTACT.phone
							})]
						}),
						/* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ jsx(MessageCircle, { className: "w-4 h-4 text-cyan-300 shrink-0" }), /* @__PURE__ */ jsx("a", {
								href: `https://wa.me/${CONTACT.whatsapp}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "hover:text-white transition-colors duration-200",
								"data-testid": "footer-whatsapp",
								children: "WhatsApp us"
							})]
						}),
						/* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ jsx(MapPin, { className: "w-4 h-4 text-cyan-300 shrink-0" }), /* @__PURE__ */ jsx("span", {
								"data-testid": "footer-location",
								children: CONTACT.location
							})]
						})
					]
				})] })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "border-t border-white/10 py-6 text-center text-xs text-slate-500",
			"data-testid": "footer-copyright",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" SL Launchers. All rights reserved."
			]
		})]
	});
}
// src/lib/googleAds.js
var SEND_TO = {
	SUBMIT_LEAD_FORM: "AW-18612251807/c68jCM7h3cQdEJ_ZgatF",
	BOOK_APPOINTMENT: "AW-18612251807/7V5oCIT43MQdEJ_ZgatF",
	SIGNUP: "AW-18612251807/9Lo4CJOy4sQdEJ_ZgatF"
};
function reportConversion(category, details = {}) {
	if (typeof window.gtag !== "function" || !SEND_TO[category]) return;
	window.gtag("event", "conversion", {
		send_to: SEND_TO[category],
		...details
	});
}
function trackEvent(action, params = {}) {
	if (typeof window.gtag !== "function") return;
	window.gtag("event", action, params);
}
var trackWhatsAppClick = () => trackEvent("whatsapp_click", { event_category: "engagement" });
var trackPhoneClick = () => trackEvent("phone_click", { event_category: "engagement" });
var trackBookingPageView = () => trackEvent("booking_page_view", { event_category: "engagement" });
// src/components/FloatingActions.jsx
function FloatingActions() {
	return /* @__PURE__ */ jsxs("div", {
		className: "fixed bottom-20 md:bottom-4 right-4 z-40 flex flex-col gap-3",
		"data-testid": "floating-actions",
		children: [/* @__PURE__ */ jsx("a", {
			href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hi SL Launchers, I'd like to discuss a project.")}`,
			target: "_blank",
			rel: "noopener noreferrer",
			"aria-label": "Chat on WhatsApp",
			onClick: trackWhatsAppClick,
			className: "w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:scale-105 transition-transform duration-200 flex items-center justify-center",
			"data-testid": "floating-whatsapp-button",
			children: /* @__PURE__ */ jsx(MessageCircle, { className: "w-5 h-5" })
		}), /* @__PURE__ */ jsx("a", {
			href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
			"aria-label": "Call us",
			onClick: trackPhoneClick,
			className: "w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:scale-105 transition-transform duration-200 flex items-center justify-center",
			"data-testid": "floating-call-button",
			children: /* @__PURE__ */ jsx(Phone, { className: "w-5 h-5" })
		})]
	});
}
// src/components/MobileCtaBar.jsx
function MobileCtaBar() {
	const [visible, setVisible] = useState(false);
	const [dismissed, setDismissed] = useState(false);
	const { pathname } = useLocation();
	useEffect(() => {
		setDismissed(false);
		const onScroll = () => setVisible(window.scrollY > 500);
		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener("scroll", onScroll);
	}, [pathname]);
	if (dismissed || pathname === "/contact" || pathname === "/book") return null;
	return /* @__PURE__ */ jsx("div", {
		className: `fixed inset-x-0 bottom-0 z-40 md:hidden transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-full"}`,
		"data-testid": "mobile-cta-bar",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-3 mb-3 rounded-2xl bg-[#0B1739]/95 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/40 p-2.5 flex items-center gap-2",
			children: [
				/* @__PURE__ */ jsx("a", {
					href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
					"aria-label": "Call us",
					onClick: trackPhoneClick,
					className: "w-11 h-11 shrink-0 rounded-xl bg-blue-600 text-white flex items-center justify-center",
					"data-testid": "mobile-cta-call",
					children: /* @__PURE__ */ jsx(Phone, { className: "w-5 h-5" })
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: "/book",
					className: "flex-1 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold flex items-center justify-center gap-2",
					"data-testid": "mobile-cta-book",
					children: [/* @__PURE__ */ jsx(CalendarCheck, { className: "w-5 h-5" }), "Book a Free Call"]
				}),
				/* @__PURE__ */ jsx("button", {
					onClick: () => setDismissed(true),
					"aria-label": "Dismiss",
					className: "w-11 h-11 shrink-0 rounded-xl text-slate-400 hover:text-white flex items-center justify-center",
					"data-testid": "mobile-cta-dismiss",
					children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
				})
			]
		})
	});
}
// src/components/Reveal.jsx
function Reveal({ children, delay = 0, className = "" }) {
	if (useReducedMotion()) return /* @__PURE__ */ jsx("div", {
		className,
		children
	});
	return /* @__PURE__ */ jsx(motion.div, {
		className,
		initial: {
			opacity: 1,
			y: 14
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-40px"
		},
		transition: {
			duration: .28,
			delay,
			ease: "easeOut"
		},
		children
	});
}
// src/data/seoMeta.js
var SEO = {
	"/": {
		title: "SL Launchers — Software, AI & Blockchain for Business",
		description: "Websites, custom apps, AI automation and blockchain platforms. One accountable team serving clients worldwide."
	},
	"/services": {
		title: "Services — Web Dev, AI & Marketing | SL Launchers",
		description: "Full-stack growth services: web design & software, AI automation, blockchain, SEO, PPC and social media marketing."
	},
	"/blog": {
		title: "Blog — Software, AI, Blockchain & Marketing | SL Launchers",
		description: "Practical insights on software, AI, blockchain and digital marketing from the SL Launchers team."
	},
	"/contact": {
		title: "Contact — Start Your Project | SL Launchers",
		description: "Tell us about your project — web dev, SEO, AI or blockchain. We respond within one business day."
	},
	"/privacy": {
		title: "Privacy Policy — How We Protect Your Data | SL Launchers",
		description: "How SL Launchers collects, uses and protects your information when you contact us or use our website."
	},
	"/book": {
		title: "Book a Free Strategy Call | SL Launchers",
		description: "Book a free 30-minute strategy call. Google Meet link included with every booking."
	},
	"/about": {
		title: "About SL Launchers — Software, AI & Blockchain Studio",
		description: "One accountable team delivering websites, AI automation and blockchain products for clients worldwide."
	},
	"/terms": {
		title: "Terms of Service | SL Launchers",
		description: "Terms and conditions for using the SL Launchers website and services."
	},
	"/blog/how-ai-is-changing-software-development": {
		title: "AI in Software Development: 2026 Guide | SL Launchers",
		description: "From AI-assisted coding to automated testing, how artificial intelligence is reshaping modern software builds."
	},
	"/blog/blockchain-beyond-crypto": {
		title: "Real Business Use Cases for Blockchain | SL Launchers",
		description: "Supply chains, digital identity, smart contracts — where blockchain actually delivers business value today."
	},
	"/blog/choosing-web-development-partner": {
		title: "Choosing a Software Development Partner | SL Launchers",
		description: "The questions to ask, red flags to avoid, and how to protect your budget and timeline."
	},
	"/blog/seo-in-the-age-of-ai-search": {
		title: "What Still Works in AI-Era SEO | SL Launchers",
		description: "AI overviews are changing search. Here's what still drives organic growth and what changed forever."
	},
	"/blog/ppc-vs-seo-where-to-invest": {
		title: "PPC vs SEO: Budget Guide | SL Launchers",
		description: "A practical framework for deciding between paid and organic channels based on your stage and goals."
	},
	"/services/web-development": {
		title: "Web Design & Software Development | SL Launchers",
		description: "Fast, conversion-focused websites and custom web applications. UI/UX, e-commerce, WordPress, ongoing support."
	},
	"/services/ai-development": {
		title: "AI Development & Automation | SL Launchers",
		description: "AI chatbots, custom LLM integrations, workflow automation, machine learning and analytics for your business."
	},
	"/services/blockchain-development": {
		title: "Blockchain Development | SL Launchers",
		description: "Smart contracts, dApps, token platforms and Web3 integrations designed, audited and shipped for production."
	},
	"/services/seo": {
		title: "Search Engine Optimization | SL Launchers",
		description: "AI SEO, local SEO, technical SEO and e-commerce SEO that turn search visibility into qualified leads."
	},
	"/services/ppc": {
		title: "PPC & Paid Advertising | SL Launchers",
		description: "Google Ads, Meta ads and retargeting funnels that reduce acquisition costs and scale revenue predictably."
	},
	"/services/ecommerce-development": {
		title: "E-commerce Development & Amazon Services | SL Launchers",
		description: "Amazon VA services, product hunting, Shopify and WooCommerce store builds, custom stores and B2B e-commerce — built and run by a team that runs its own brands."
	},
	"/services/social-media-marketing": {
		title: "Social Media Marketing | SL Launchers",
		description: "Content strategy, social media management and AI-enhanced creative that turn followers into customers."
	}
};
function seoFor(path) {
	return SEO[path] ?? {
		title: "SL Launchers — Software, AI & Blockchain",
		description: "Websites, custom apps, AI automation and blockchain platforms from one accountable team."
	};
}
// src/components/Seo.jsx
var SITE = "https://sllaunchers.com";
function Seo({ title, description, path = "/", noindex = false }) {
	if (typeof window === "undefined") return null;
	const meta = title && description ? {
		title,
		description
	} : seoFor(path);
	const url = `${SITE}${path}`;
	if (noindex) return /* @__PURE__ */ jsxs(Helmet, {
		prioritizeSeoTags: true,
		children: [
			/* @__PURE__ */ jsx("title", { children: meta.title }),
			/* @__PURE__ */ jsx("meta", {
				name: "description",
				content: meta.description
			}),
			/* @__PURE__ */ jsx("meta", {
				name: "robots",
				content: "noindex, nofollow",
				"data-rh": "true"
			})
		]
	});
	return /* @__PURE__ */ jsxs(Helmet, { children: [
		/* @__PURE__ */ jsx("title", { children: meta.title }),
		/* @__PURE__ */ jsx("meta", {
			name: "description",
			content: meta.description
		}),
		/* @__PURE__ */ jsx("link", {
			rel: "canonical",
			href: url
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:title",
			content: meta.title
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:description",
			content: meta.description
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:url",
			content: url
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:title",
			content: meta.title
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:description",
			content: meta.description
		})
	] });
}
// src/components/ui/input.jsx
var Input = React$1.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ jsx("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
// src/components/ui/textarea.jsx
var Textarea = React$1.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ jsx("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
// src/components/EnquiryForm.jsx
var API$2 = `https://sl-launchers-ai--5juga99h.preview.emergentagent.com/api`;
var initial = {
	name: "",
	company: "",
	email: "",
	phone: "",
	service: "",
	message: "",
	website: ""
};
function EnquiryForm({ defaultService = "" }) {
	const [form, setForm] = useState({
		...initial,
		service: defaultService
	});
	const [errors, setErrors] = useState({});
	const [sending, setSending] = useState(false);
	const set = (key) => (e) => {
		setForm({
			...form,
			[key]: e.target.value
		});
		if (errors[key]) setErrors({
			...errors,
			[key]: null
		});
	};
	const validate = () => {
		const errs = {};
		if (!form.name.trim() || form.name.trim().length < 2) errs.name = "Please enter your name.";
		if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email address.";
		if (!form.message.trim() || form.message.trim().length < 10) errs.message = "Please tell us a little about your project (at least 10 characters).";
		return errs;
	};
	const submit = async (e) => {
		e.preventDefault();
		const errs = validate();
		if (Object.keys(errs).length) {
			setErrors(errs);
			toast.error("Please fix the highlighted fields.");
			return;
		}
		setSending(true);
		try {
			await axios.post(`${API$2}/enquiries`, form);
			reportConversion("SUBMIT_LEAD_FORM");
			toast.success("Inquiry sent. We'll get back to you within one business day.");
			setForm({
				...initial,
				service: defaultService
			});
			setErrors({});
		} catch (err) {
			const detail = err?.response?.data?.detail;
			toast.error(typeof detail === "string" ? detail : "Something went wrong sending your inquiry. Please try again, or email us directly at " + CONTACT.email + ".");
		} finally {
			setSending(false);
		}
	};
	const inputCls = (field) => `bg-white border ${errors[field] ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-blue-500"} h-12 text-[#0B1739] placeholder:text-slate-400`;
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "space-y-5",
		"data-testid": "enquiry-form",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "text",
				name: "website",
				value: form.website,
				onChange: set("website"),
				tabIndex: -1,
				autoComplete: "off",
				"aria-hidden": "true",
				style: {
					position: "absolute",
					left: "-9999px",
					width: 1,
					height: 1,
					opacity: 0
				},
				"data-testid": "enquiry-website-honeypot"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-5",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("label", {
							htmlFor: "enquiry-name",
							className: "block text-sm font-medium text-[#0B1739] mb-1.5",
							children: "Name *"
						}),
						/* @__PURE__ */ jsx(Input, {
							id: "enquiry-name",
							placeholder: "Your name",
							value: form.name,
							onChange: set("name"),
							className: inputCls("name"),
							"aria-invalid": !!errors.name,
							"data-testid": "enquiry-name-input"
						}),
						errors.name && /* @__PURE__ */ jsx("p", {
							className: "text-xs text-red-500 mt-1.5",
							"data-testid": "enquiry-name-error",
							children: errors.name
						})
					] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "enquiry-company",
						className: "block text-sm font-medium text-[#0B1739] mb-1.5",
						children: "Company"
					}), /* @__PURE__ */ jsx(Input, {
						id: "enquiry-company",
						placeholder: "Your company",
						value: form.company,
						onChange: set("company"),
						className: inputCls("company"),
						"data-testid": "enquiry-company-input"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("label", {
							htmlFor: "enquiry-email",
							className: "block text-sm font-medium text-[#0B1739] mb-1.5",
							children: "Email *"
						}),
						/* @__PURE__ */ jsx(Input, {
							id: "enquiry-email",
							type: "email",
							placeholder: "you@company.com",
							value: form.email,
							onChange: set("email"),
							className: inputCls("email"),
							"aria-invalid": !!errors.email,
							"data-testid": "enquiry-email-input"
						}),
						errors.email && /* @__PURE__ */ jsx("p", {
							className: "text-xs text-red-500 mt-1.5",
							"data-testid": "enquiry-email-error",
							children: errors.email
						})
					] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "enquiry-phone",
						className: "block text-sm font-medium text-[#0B1739] mb-1.5",
						children: "Phone"
					}), /* @__PURE__ */ jsx(Input, {
						id: "enquiry-phone",
						type: "tel",
						placeholder: "Your phone number",
						value: form.phone,
						onChange: set("phone"),
						className: inputCls("phone"),
						"data-testid": "enquiry-phone-input"
					})] })
				]
			}),
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
				htmlFor: "enquiry-service",
				className: "block text-sm font-medium text-[#0B1739] mb-1.5",
				children: "Service"
			}), /* @__PURE__ */ jsxs("select", {
				id: "enquiry-service",
				value: form.service,
				onChange: set("service"),
				className: "w-full h-12 rounded-md bg-white border border-slate-200 px-3 text-sm text-[#0B1739] focus:border-blue-500 focus:outline-none",
				"data-testid": "enquiry-service-select",
				children: [
					/* @__PURE__ */ jsx("option", {
						value: "",
						children: "Which service are you interested in?"
					}),
					SERVICES.map((s) => /* @__PURE__ */ jsx("option", {
						value: s.title,
						children: s.title
					}, s.id)),
					/* @__PURE__ */ jsx("option", {
						value: "Other",
						children: "Something else"
					})
				]
			})] }),
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("label", {
					htmlFor: "enquiry-message",
					className: "block text-sm font-medium text-[#0B1739] mb-1.5",
					children: "Project details *"
				}),
				/* @__PURE__ */ jsx(Textarea, {
					id: "enquiry-message",
					placeholder: "Tell us about your project, goals and timeline",
					value: form.message,
					onChange: set("message"),
					rows: 5,
					className: inputCls("message"),
					"aria-invalid": !!errors.message,
					"data-testid": "enquiry-message-input"
				}),
				errors.message && /* @__PURE__ */ jsx("p", {
					className: "text-xs text-red-500 mt-1.5",
					"data-testid": "enquiry-message-error",
					children: errors.message
				})
			] }),
			/* @__PURE__ */ jsxs("p", {
				className: "text-xs text-slate-500 leading-relaxed",
				children: [
					"By submitting, you agree to our",
					" ",
					/* @__PURE__ */ jsx("a", {
						href: "/privacy",
						className: "text-blue-600 underline underline-offset-2",
						"data-testid": "privacy-link",
						children: "privacy policy"
					}),
					". We'll only use your details to respond to your inquiry."
				]
			}),
			/* @__PURE__ */ jsx(Button, {
				type: "submit",
				disabled: sending,
				className: "w-full h-12 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-semibold",
				"data-testid": "enquiry-submit-button",
				children: sending ? "Sending..." : "Send Project Inquiry"
			})
		]
	});
}
// src/components/OwnBrands.jsx
var BRANDS = [{
	name: "CodeNatura.shop",
	url: "https://codenatura.shop",
	logo: "/codenatura-shop.jpg",
	logoAlt: "Code Natura logo",
	blurb: "A Himalayan shilajit brand for the UK market — resin, capsules and drops, lab-tested, with free UK delivery over a minimum order."
}, {
	name: "CodeNatura.com",
	url: "https://codenatura.com",
	logo: "/codenatura-com.png",
	logoAlt: "Code Natura Europe logo",
	blurb: "The European sister store — premium Himalayan shilajit resin, lab-tested with 80+ minerals and no additives, shipping across Europe in six languages."
}];
function OwnBrands({ compact = false }) {
	return /* @__PURE__ */ jsx("section", {
		className: "py-16 sm:py-24 bg-white border-y border-slate-200",
		"data-testid": "own-brands",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-[1200px] mx-auto px-5 sm:px-8",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "text-xs tracking-[0.25em] uppercase font-bold text-blue-600",
					children: "Our own brands"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-4 max-w-2xl",
					children: "We run our own stores. So we know what works."
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-base sm:text-lg text-slate-500 mt-4 max-w-2xl",
					children: "These e-commerce brands are built and run by our own team — the same platforms, tools and processes we use for clients."
				}),
				/* @__PURE__ */ jsx("div", {
					className: `grid grid-cols-1 ${compact ? "" : "md:grid-cols-2"} gap-6 mt-10`,
					children: BRANDS.map((b) => /* @__PURE__ */ jsxs("a", {
						href: b.url,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "group rounded-2xl bg-[#F5F8FF] border border-slate-200 overflow-hidden hover:shadow-lg hover:shadow-blue-900/10 transition-shadow duration-200",
						"data-testid": `brand-${b.name.replace(/\./g, "-")}`,
						children: [/* @__PURE__ */ jsx("div", {
							className: "aspect-[1200/630] bg-white overflow-hidden",
							children: /* @__PURE__ */ jsx("img", {
								src: b.logo,
								alt: b.logoAlt,
								className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
								loading: "lazy",
								width: "1200",
								height: "630"
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "p-6",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-heading font-bold text-[#0B1739]",
									children: b.name
								}), /* @__PURE__ */ jsx(ExternalLink, { className: "w-4 h-4 text-blue-600" })]
							}), /* @__PURE__ */ jsx("p", {
								className: "text-sm text-slate-500 mt-2 leading-relaxed",
								children: b.blurb
							})]
						})]
					}, b.name))
				})
			]
		})
	});
}
// src/components/ui/accordion.jsx
var Accordion = AccordionPrimitive.Root;
var AccordionItem = React$1.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(AccordionPrimitive.Item, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = React$1.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsx(AccordionPrimitive.Header, {
	className: "flex",
	children: /* @__PURE__ */ jsxs(AccordionPrimitive.Trigger, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;
var AccordionContent = React$1.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsx(AccordionPrimitive.Content, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ jsx("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;
// src/pages/Home.jsx
var Eyebrow = ({ children, dark = false }) => /* @__PURE__ */ jsxs("span", {
	className: `inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-bold ${dark ? "text-cyan-300" : "text-blue-600"}`,
	children: [/* @__PURE__ */ jsx("span", { className: `w-6 h-px ${dark ? "bg-cyan-300" : "bg-blue-600"}` }), children]
});
function HeroVisual() {
	return /* @__PURE__ */ jsxs("div", {
		className: "relative h-[400px] sm:h-[480px] w-full max-w-[520px] mx-auto lg:mx-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "absolute left-0 right-6 top-6 rounded-2xl glass-dark shadow-2xl shadow-black/40 overflow-hidden floaty-slow",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-1.5 px-4 py-3 border-b border-white/10",
					children: [
						/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-red-400/80" }),
						/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400/80" }),
						/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-400/80" }),
						/* @__PURE__ */ jsx("span", {
							className: "ml-3 text-[11px] text-slate-400 font-mono",
							children: "launch.ts"
						})
					]
				}), /* @__PURE__ */ jsxs("pre", {
					className: "px-5 py-4 text-[12.5px] leading-6 font-mono text-slate-300 overflow-hidden",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "text-violet-300",
							children: "const"
						}),
						" project = ",
						/* @__PURE__ */ jsx("span", {
							className: "text-violet-300",
							children: "await"
						}),
						" sl.",
						/* @__PURE__ */ jsx("span", {
							className: "text-sky-300",
							children: "launch"
						}),
						"(",
						"{",
						"\n",
						"  web: ",
						/* @__PURE__ */ jsx("span", {
							className: "text-emerald-300",
							children: "\"React · Next.js\""
						}),
						",",
						"\n",
						"  ai: ",
						/* @__PURE__ */ jsx("span", {
							className: "text-emerald-300",
							children: "\"LLM agents + automation\""
						}),
						",",
						"\n",
						"  chain: ",
						/* @__PURE__ */ jsx("span", {
							className: "text-emerald-300",
							children: "\"Solidity · Solana\""
						}),
						",",
						"\n",
						"  growth: [",
						/* @__PURE__ */ jsx("span", {
							className: "text-emerald-300",
							children: "\"SEO\""
						}),
						", ",
						/* @__PURE__ */ jsx("span", {
							className: "text-emerald-300",
							children: "\"PPC\""
						}),
						", ",
						/* @__PURE__ */ jsx("span", {
							className: "text-emerald-300",
							children: "\"Social\""
						}),
						"],",
						"\n",
						"}",
						");",
						"\n",
						"\n",
						/* @__PURE__ */ jsx("span", {
							className: "text-slate-500",
							children: "// ✓ one team · one roadmap"
						}),
						"\n",
						"project.",
						/* @__PURE__ */ jsx("span", {
							className: "text-sky-300",
							children: "ship"
						}),
						"()",
						/* @__PURE__ */ jsx("span", {
							className: "caret text-cyan-300",
							children: "▍"
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "absolute left-2 sm:-left-8 bottom-0 sm:bottom-10 w-[240px] rounded-2xl bg-white shadow-2xl shadow-blue-900/30 p-4 floaty",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("span", {
						className: "w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center",
						children: /* @__PURE__ */ jsx(Bot, { className: "w-4 h-4 text-white" })
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
						className: "text-xs font-semibold text-[#0B1739]",
						children: ["AI Assistant ", /* @__PURE__ */ jsx("span", {
							className: "text-[9px] font-normal text-slate-400",
							children: "(example)"
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "text-[10px] text-emerald-600 flex items-center gap-1",
						children: [/* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" }), " Online 24/7"]
					})] })]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-3 rounded-lg bg-slate-100 px-3 py-2 text-[11px] text-slate-600",
					children: "Booked your demo for Tuesday 10:00. Confirmation sent ✓"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "hidden sm:block absolute right-0 bottom-0 w-[220px] rounded-2xl glass-dark p-4 shadow-2xl shadow-black/40 floaty",
				style: { animationDelay: "1.5s" },
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "text-[11px] text-slate-400 font-mono",
							children: ["Contract.sol ", /* @__PURE__ */ jsx("span", {
								className: "text-[9px] text-slate-500",
								children: "(example)"
							})]
						}), /* @__PURE__ */ jsx(ShieldCheck, { className: "w-4 h-4 text-emerald-400" })]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-2 text-sm font-semibold text-white",
						children: "Deployed & verified"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden",
						children: /* @__PURE__ */ jsx("div", { className: "h-full w-full bg-gradient-to-r from-violet-400 to-cyan-300" })
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-2 text-[10px] text-slate-500 font-mono",
						children: "0x7f3a…c91e · mainnet"
					})
				]
			})
		]
	});
}
var SLUG_FOR$1 = {
	web: "web-development",
	ai: "ai-development",
	blockchain: "blockchain-development",
	seo: "seo",
	ppc: "ppc",
	smm: "social-media-marketing",
	ecommerce: "ecommerce-development"
};
function Home() {
	const [ai, chain, ...others] = [
		SERVICES.find((s) => s.id === "ai"),
		SERVICES.find((s) => s.id === "blockchain"),
		...SERVICES.filter((s) => s.id !== "ai" && s.id !== "blockchain")
	];
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "home-page",
		children: [
			/* @__PURE__ */ jsx(Seo, { path: "/" }),
			/* @__PURE__ */ jsxs("section", {
				className: "relative bg-ink overflow-hidden pt-32 sm:pt-40 pb-20 sm:pb-28",
				"data-testid": "hero-section",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
					/* @__PURE__ */ jsx("div", { className: "glow w-[520px] h-[520px] bg-blue-600/30 -top-40 -left-20" }),
					/* @__PURE__ */ jsx("div", { className: "glow w-[420px] h-[420px] bg-cyan-400/20 top-40 right-0" }),
					/* @__PURE__ */ jsx("div", { className: "glow w-[360px] h-[360px] bg-violet-500/20 bottom-0 left-1/3" }),
					/* @__PURE__ */ jsxs("div", {
						className: "relative max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-10 items-center",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300",
								"data-testid": "hero-eyebrow",
								children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5 text-cyan-300" }), "Software · AI · Blockchain · Growth"]
							}) }),
							/* @__PURE__ */ jsx(Reveal, {
								delay: .08,
								children: /* @__PURE__ */ jsxs("h1", {
									className: "font-heading text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.1rem] font-bold tracking-tight !text-white mt-6",
									"data-testid": "hero-heading",
									children: [
										"We build the tech.",
										" ",
										/* @__PURE__ */ jsx("span", {
											className: "text-gradient-hero",
											children: "Then we grow it."
										})
									]
								})
							}),
							/* @__PURE__ */ jsx(Reveal, {
								delay: .16,
								children: /* @__PURE__ */ jsx("p", {
									className: "text-base sm:text-lg leading-relaxed text-slate-400 mt-6 max-w-xl",
									"data-testid": "hero-subheading",
									children: "Websites, custom apps, AI automation and blockchain platforms — designed, engineered and marketed by one senior team, so nothing gets lost between vendors."
								})
							}),
							/* @__PURE__ */ jsx(Reveal, {
								delay: .24,
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap gap-3.5 mt-9",
									children: [/* @__PURE__ */ jsx(Button, {
										asChild: true,
										size: "lg",
										className: "rounded-full bg-blue-600 hover:bg-blue-500 text-white px-7 min-h-12 shadow-lg shadow-blue-600/30 transition-transform duration-200 hover:-translate-y-0.5",
										"data-testid": "hero-cta-primary",
										children: /* @__PURE__ */ jsxs(Link, {
											to: "/book",
											children: ["Book a Free Strategy Call ", /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 w-4 h-4" })]
										})
									}), /* @__PURE__ */ jsx(Button, {
										asChild: true,
										size: "lg",
										variant: "outline",
										className: "rounded-full bg-white/5 hover:bg-white/10 border-white/20 text-white hover:text-white px-7 min-h-12",
										"data-testid": "hero-cta-secondary",
										children: /* @__PURE__ */ jsx(Link, {
											to: "/services",
											children: "Explore Services"
										})
									})]
								})
							}),
							/* @__PURE__ */ jsx(Reveal, {
								delay: .3,
								children: /* @__PURE__ */ jsx("ul", {
									className: "flex flex-wrap gap-x-6 gap-y-2.5 mt-9 text-sm text-slate-400",
									children: [
										"Fixed quotes, no surprises",
										"Reply within 1 business day",
										"You own the code"
									].map((t) => /* @__PURE__ */ jsxs("li", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-cyan-300" }),
											" ",
											t
										]
									}, t))
								})
							})
						] }), /* @__PURE__ */ jsx(Reveal, {
							delay: .15,
							children: /* @__PURE__ */ jsx(HeroVisual, {})
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "bg-white border-b border-slate-200 py-9",
				"data-testid": "trust-ticker",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "text-center text-xs tracking-[0.22em] uppercase font-bold text-slate-400 mb-6",
						children: "Technologies and platforms we build with"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "marquee overflow-hidden",
						children: /* @__PURE__ */ jsx("div", {
							className: "marquee-track",
							children: [...TECH_STACK, ...TECH_STACK].map((t, i) => /* @__PURE__ */ jsx("span", {
								"aria-hidden": i >= TECH_STACK.length,
								className: "ticker-item",
								children: t
							}, i))
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "sr-only",
						children: "We build with React, Next.js, Node.js, TypeScript and Python for web applications; OpenAI, Claude and LangChain for AI assistants and workflow automation; Solidity, Ethereum, Solana and Polygon for smart contracts and Web3 platforms; Shopify and WordPress for e-commerce and content sites; AWS and Google Cloud for hosting and infrastructure; PostgreSQL and MongoDB for data; and Google Ads and Meta Ads for paid acquisition."
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-20 sm:py-28 bg-white",
				"data-testid": "services-section",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col md:flex-row md:items-end md:justify-between gap-6",
							children: [/* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx(Eyebrow, { children: "What we do" }), /* @__PURE__ */ jsxs("h2", {
								className: "font-heading text-3xl sm:text-[2.6rem] font-bold tracking-tight mt-4 max-w-2xl leading-tight",
								children: ["Six capabilities. ", /* @__PURE__ */ jsx("span", {
									className: "text-gradient-blue",
									children: "One accountable team."
								})]
							})] }), /* @__PURE__ */ jsx(Reveal, {
								delay: .05,
								children: /* @__PURE__ */ jsxs(Link, {
									to: "/services",
									className: "inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-500",
									"data-testid": "services-all-link",
									children: ["View all services ", /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
								})
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 lg:grid-cols-2 gap-6 mt-14",
							children: [{
								s: ai,
								img: "/sl-hero.webp",
								alt: "AI circuit brain illustration"
							}, {
								s: chain,
								img: "/sl-blockchain.webp",
								alt: "Connected blockchain blocks"
							}].map(({ s, img, alt }, i) => /* @__PURE__ */ jsx(Reveal, {
								delay: i * .06,
								children: /* @__PURE__ */ jsx(Link, {
									to: `/services/${SLUG_FOR$1[s.id]}`,
									className: "group block h-full",
									"data-testid": `service-card-${s.id}`,
									children: /* @__PURE__ */ jsxs("div", {
										className: "relative h-full min-h-[380px] rounded-2xl overflow-hidden bg-ink",
										children: [
											/* @__PURE__ */ jsx("img", {
												src: img,
												alt,
												className: "absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105",
												loading: "lazy",
												width: "1200",
												height: "675"
											}),
											/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#060B1D] via-[#060B1D]/80 to-[#060B1D]/10" }),
											/* @__PURE__ */ jsxs("div", {
												className: "relative h-full flex flex-col justify-end p-8",
												children: [
													/* @__PURE__ */ jsx("span", {
														className: "w-11 h-11 rounded-xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center",
														children: /* @__PURE__ */ jsx(s.icon, { className: "w-5 h-5 text-cyan-300" })
													}),
													/* @__PURE__ */ jsx("h3", {
														className: "font-heading text-2xl font-bold !text-white mt-5",
														children: s.title
													}),
													/* @__PURE__ */ jsx("p", {
														className: "text-sm text-slate-300 leading-relaxed mt-2 max-w-md",
														children: s.description
													}),
													/* @__PURE__ */ jsx("div", {
														className: "flex flex-wrap gap-2 mt-5",
														children: s.items.slice(0, 4).map((item) => /* @__PURE__ */ jsx("span", {
															className: "text-xs text-slate-200 rounded-full border border-white/15 bg-white/5 px-3 py-1",
															children: item
														}, item))
													}),
													/* @__PURE__ */ jsxs("span", {
														className: "inline-flex items-center gap-1.5 text-sm text-cyan-300 font-semibold mt-6",
														children: ["Learn more ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })]
													})
												]
											})
										]
									})
								})
							}, s.id))
						}),
						/* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6",
							children: others.map((s, i) => /* @__PURE__ */ jsx(Reveal, {
								delay: i * .05,
								children: /* @__PURE__ */ jsx(Link, {
									to: `/services/${SLUG_FOR$1[s.id]}`,
									className: "group block h-full",
									"data-testid": `service-card-${s.id}`,
									children: /* @__PURE__ */ jsxs("div", {
										className: "card-lift h-full rounded-2xl bg-white border border-slate-200 p-7 flex flex-col",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center transition-colors duration-200 group-hover:bg-blue-600",
												children: /* @__PURE__ */ jsx(s.icon, { className: "w-5 h-5 text-blue-600 transition-colors duration-200 group-hover:text-white" })
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "font-heading text-lg font-semibold mt-5 leading-snug",
												children: s.title
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-sm text-slate-500 leading-relaxed mt-2",
												children: s.tagline
											}),
											/* @__PURE__ */ jsx("ul", {
												className: "mt-4 space-y-1.5",
												children: s.items.slice(0, 3).map((item) => /* @__PURE__ */ jsxs("li", {
													className: "text-sm text-slate-600 flex items-start gap-2",
													children: [/* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5 text-cyan-500 mt-1 shrink-0" }), item]
												}, item))
											}),
											/* @__PURE__ */ jsxs("span", {
												className: "inline-flex items-center gap-1.5 text-sm text-blue-600 font-semibold mt-auto pt-5",
												children: ["Learn more ", /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" })]
											})
										]
									})
								})
							}, s.id))
						})
					]
				})
			}),
			/* @__PURE__ */ jsx(OwnBrands, {}),
			/* @__PURE__ */ jsxs("section", {
				className: "relative py-20 sm:py-28 bg-ink overflow-hidden",
				"data-testid": "why-section",
				children: [/* @__PURE__ */ jsx("div", { className: "glow w-[500px] h-[500px] bg-blue-600/20 -right-40 top-0" }), /* @__PURE__ */ jsx("div", {
					className: "relative max-w-[1200px] mx-auto px-5 sm:px-8",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center",
						children: [/* @__PURE__ */ jsxs(Reveal, { children: [
							/* @__PURE__ */ jsx(Eyebrow, {
								dark: true,
								children: "Why SL Launchers"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "font-heading text-3xl sm:text-[2.6rem] font-bold tracking-tight !text-white mt-4 leading-tight",
								children: "No more juggling a developer, an agency and a freelancer."
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-base sm:text-lg leading-relaxed text-slate-400 mt-5",
								children: "The people who plan your product are the same people who build it and bring in customers. Fewer handovers, faster decisions, and one team that owns the result."
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-8 rounded-2xl overflow-hidden border border-white/10 relative",
								children: [
									/* @__PURE__ */ jsx("img", {
										src: "/sl-office.webp",
										alt: "SL Launchers team collaborating in the office",
										className: "w-full h-64 object-cover",
										loading: "lazy",
										width: "1200",
										height: "800"
									}),
									/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#060B1D]/70 to-transparent" }),
									/* @__PURE__ */ jsx("div", {
										className: "absolute bottom-4 left-4 right-4 flex flex-wrap gap-2",
										children: [{
											i: Globe2,
											t: "Clients worldwide"
										}, {
											i: Clock,
											t: "Your time zone"
										}].map(({ i: I, t }) => /* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0B1739]",
											children: [
												/* @__PURE__ */ jsx(I, { className: "w-3.5 h-3.5 text-blue-600" }),
												" ",
												t
											]
										}, t))
									})
								]
							})
						] }), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: WHY_US.map((w, i) => /* @__PURE__ */ jsx(Reveal, {
								delay: i * .05,
								children: /* @__PURE__ */ jsxs("div", {
									className: "h-full rounded-2xl glass-dark p-6 transition-colors duration-300 hover:border-cyan-300/40",
									"data-testid": `why-item-${i}`,
									children: [
										/* @__PURE__ */ jsxs("span", {
											className: "font-heading text-sm font-bold text-cyan-300",
											children: ["0", i + 1]
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "font-heading text-lg font-semibold !text-white mt-2",
											children: w.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-sm text-slate-400 leading-relaxed mt-2",
											children: w.description
										})
									]
								})
							}, w.title))
						})]
					})
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-20 sm:py-28 bg-[#F5F8FF]",
				"data-testid": "process-section",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8",
					children: [/* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
						className: "text-center max-w-2xl mx-auto",
						children: [/* @__PURE__ */ jsx(Eyebrow, { children: "How it works" }), /* @__PURE__ */ jsx("h2", {
							className: "font-heading text-3xl sm:text-[2.6rem] font-bold tracking-tight mt-4 leading-tight",
							children: "From first call to launch in four clear steps"
						})]
					}) }), /* @__PURE__ */ jsxs("div", {
						className: "relative mt-16",
						children: [/* @__PURE__ */ jsx("div", { className: "hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-blue-200 via-blue-400 to-cyan-300" }), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8",
							children: PROCESS.map((p, i) => /* @__PURE__ */ jsx(Reveal, {
								delay: i * .08,
								children: /* @__PURE__ */ jsxs("div", {
									className: "relative text-center px-2",
									"data-testid": `process-step-${i}`,
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "relative z-10 mx-auto w-14 h-14 rounded-2xl bg-white border border-blue-200 shadow-lg shadow-blue-600/10 flex items-center justify-center font-heading text-lg font-bold text-blue-600",
											children: p.step
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "font-heading text-lg font-semibold mt-6",
											children: p.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-sm text-slate-500 leading-relaxed mt-2.5",
											children: p.description
										})
									]
								})
							}, p.step))
						})]
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-20 sm:py-28 bg-white",
				"data-testid": "engagement-section",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8",
					children: [/* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
						className: "text-center max-w-2xl mx-auto",
						children: [
							/* @__PURE__ */ jsx(Eyebrow, { children: "Ways to work with us" }),
							/* @__PURE__ */ jsx("h2", {
								className: "font-heading text-3xl sm:text-[2.6rem] font-bold tracking-tight mt-4 leading-tight",
								children: "Pick the model that fits your stage"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-base text-slate-500 mt-4",
								children: "Every engagement starts with a free discovery call and a fixed, written proposal."
							})
						]
					}) }), /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 items-stretch",
						children: ENGAGEMENTS.map((e, i) => /* @__PURE__ */ jsx(Reveal, {
							delay: i * .06,
							children: /* @__PURE__ */ jsxs("div", {
								className: `h-full rounded-2xl p-8 flex flex-col ${e.highlight ? "bg-ink ring-gradient shadow-2xl shadow-blue-900/30" : "card-lift bg-white border border-slate-200"}`,
								"data-testid": `engagement-${i}`,
								children: [
									e.highlight && /* @__PURE__ */ jsx("span", {
										className: "self-start rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white mb-4",
										children: "Most popular"
									}),
									/* @__PURE__ */ jsx("h3", {
										className: `font-heading text-xl font-bold ${e.highlight ? "!text-white" : ""}`,
										children: e.name
									}),
									/* @__PURE__ */ jsx("p", {
										className: `text-sm mt-2 ${e.highlight ? "text-slate-400" : "text-slate-500"}`,
										children: e.best
									}),
									/* @__PURE__ */ jsx("ul", {
										className: "mt-6 space-y-3.5 flex-1",
										children: e.points.map((pt) => /* @__PURE__ */ jsxs("li", {
											className: `flex items-start gap-2.5 text-sm ${e.highlight ? "text-slate-300" : "text-slate-600"}`,
											children: [/* @__PURE__ */ jsx(CheckCircle2, { className: `w-4 h-4 shrink-0 mt-0.5 ${e.highlight ? "text-cyan-300" : "text-blue-600"}` }), pt]
										}, pt))
									}),
									/* @__PURE__ */ jsx(Button, {
										asChild: true,
										className: `mt-8 rounded-full min-h-11 ${e.highlight ? "bg-blue-600 hover:bg-blue-500 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`,
										"data-testid": `engagement-cta-${i}`,
										children: /* @__PURE__ */ jsx(Link, {
											to: "/contact",
											children: "Get a quote"
										})
									})
								]
							})
						}, e.name))
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				id: "industries",
				className: "py-20 sm:py-28 bg-[#F5F8FF] scroll-mt-20",
				"data-testid": "industries-section",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8",
					children: [/* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx(Eyebrow, { children: "Industries" }), /* @__PURE__ */ jsx("h2", {
						className: "font-heading text-3xl sm:text-[2.6rem] font-bold tracking-tight mt-4 max-w-2xl leading-tight",
						children: "Built around how your sector actually wins customers"
					})] }), /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14",
						children: INDUSTRIES.map((ind, i) => /* @__PURE__ */ jsx(Reveal, {
							delay: i * .05,
							children: /* @__PURE__ */ jsx(Link, {
								to: `/services/${SLUG_FOR$1[ind.service]}`,
								className: "group block h-full",
								"data-testid": `industry-card-${i}`,
								children: /* @__PURE__ */ jsxs("div", {
									className: "card-lift h-full rounded-2xl bg-white border border-slate-200 p-7 flex gap-5",
									children: [/* @__PURE__ */ jsx("span", {
										className: "w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-600/20",
										children: /* @__PURE__ */ jsx(ind.icon, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h3", {
										className: "font-heading text-lg font-semibold flex items-center gap-1.5",
										children: [ind.name, /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-slate-300 transition-colors duration-200 group-hover:text-blue-600" })]
									}), /* @__PURE__ */ jsx("p", {
										className: "text-sm text-slate-500 leading-relaxed mt-1.5",
										children: ind.detail
									})] })]
								})
							})
						}, ind.name))
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-20 sm:py-28 bg-white",
				"data-testid": "faq-section",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12",
					children: [/* @__PURE__ */ jsxs(Reveal, { children: [
						/* @__PURE__ */ jsx(Eyebrow, { children: "FAQ" }),
						/* @__PURE__ */ jsx("h2", {
							className: "font-heading text-3xl sm:text-[2.6rem] font-bold tracking-tight mt-4 leading-tight",
							children: "Questions we hear before every project"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-500 mt-5",
							children: "Something else on your mind? Message us on WhatsApp and a real person will reply."
						}),
						/* @__PURE__ */ jsxs("a", {
							href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hi SL Launchers, I have a question.")}`,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-2 mt-6 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0B1739] hover:border-emerald-500 hover:text-emerald-600 transition-colors duration-200",
							"data-testid": "faq-whatsapp",
							children: [/* @__PURE__ */ jsx(MessageCircle, { className: "w-4 h-4" }), " Ask on WhatsApp"]
						})
					] }), /* @__PURE__ */ jsx(Reveal, {
						delay: .08,
						children: /* @__PURE__ */ jsx(Accordion, {
							type: "single",
							collapsible: true,
							defaultValue: "item-0",
							className: "w-full",
							children: FAQS.map((f, i) => /* @__PURE__ */ jsxs(AccordionItem, {
								value: `item-${i}`,
								className: "border-slate-200",
								children: [/* @__PURE__ */ jsx(AccordionTrigger, {
									className: "text-left font-heading text-base sm:text-lg font-semibold text-[#0B1739] hover:no-underline py-5",
									"data-testid": `faq-q-${i}`,
									children: f.q
								}), /* @__PURE__ */ jsx(AccordionContent, {
									className: "text-sm sm:text-base text-slate-500 leading-relaxed pb-5",
									children: f.a
								})]
							}, f.q))
						})
					})]
				})
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "relative py-20 sm:py-28 bg-ink overflow-hidden",
				"data-testid": "cta-section",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
					/* @__PURE__ */ jsx("div", { className: "glow w-[520px] h-[520px] bg-blue-600/25 -left-40 top-10" }),
					/* @__PURE__ */ jsx("div", { className: "glow w-[400px] h-[400px] bg-cyan-400/15 right-0 bottom-0" }),
					/* @__PURE__ */ jsx("div", {
						className: "relative max-w-[1200px] mx-auto px-5 sm:px-8",
						children: /* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-1 lg:grid-cols-2 gap-14 items-start",
							children: [/* @__PURE__ */ jsxs(Reveal, { children: [
								/* @__PURE__ */ jsx(Eyebrow, {
									dark: true,
									children: "Let's talk"
								}),
								/* @__PURE__ */ jsxs("h2", {
									className: "font-heading text-3xl sm:text-5xl font-bold tracking-tight !text-white mt-4 leading-tight",
									children: ["Have an idea? ", /* @__PURE__ */ jsx("span", {
										className: "text-gradient-hero",
										children: "Let's launch it."
									})]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-base sm:text-lg leading-relaxed text-slate-400 mt-5 max-w-lg",
									children: "Tell us what you're building. Within one business day you'll get a reply from a senior team member with honest next steps — even if that means we're not the right fit."
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-9 space-y-3 max-w-md",
									children: [
										{
											icon: Phone,
											label: CONTACT.phone,
											href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
											id: "cta-phone-link"
										},
										{
											icon: Mail,
											label: CONTACT.email,
											href: `mailto:${CONTACT.email}`,
											id: "cta-email-link"
										},
										{
											icon: MessageCircle,
											label: "Chat on WhatsApp",
											href: `https://wa.me/${CONTACT.whatsapp}`,
											id: "cta-whatsapp-link",
											ext: true
										}
									].map((c) => /* @__PURE__ */ jsxs("a", {
										href: c.href,
										...c.ext ? {
											target: "_blank",
											rel: "noopener noreferrer"
										} : {},
										className: "flex items-center gap-4 rounded-xl glass-dark px-4 py-3.5 text-slate-200 hover:border-cyan-300/40 hover:text-white transition-colors duration-200",
										"data-testid": c.id,
										children: [/* @__PURE__ */ jsx("span", {
											className: "w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ jsx(c.icon, { className: "w-4 h-4 text-cyan-300" })
										}), c.label]
									}, c.id))
								})
							] }), /* @__PURE__ */ jsx(Reveal, {
								delay: .12,
								children: /* @__PURE__ */ jsxs("div", {
									className: "rounded-2xl bg-white p-7 sm:p-9 shadow-2xl shadow-black/40",
									children: [
										/* @__PURE__ */ jsx("h3", {
											className: "font-heading text-xl font-bold",
											children: "Request your free project plan"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-sm text-slate-500 mt-1.5 mb-6",
											children: "Takes about a minute. No obligation."
										}),
										/* @__PURE__ */ jsx(EnquiryForm, {})
									]
								})
							})]
						})
					})
				]
			})
		]
	});
}
// src/components/PageHero.jsx
function PageHero({ eyebrow, title, highlight, children, testid, compact = false }) {
	return /* @__PURE__ */ jsxs("section", {
		className: `relative bg-ink overflow-hidden pt-32 sm:pt-40 ${compact ? "pb-14 sm:pb-16" : "pb-16 sm:pb-24"}`,
		"data-testid": testid,
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
			/* @__PURE__ */ jsx("div", { className: "glow w-[480px] h-[480px] bg-blue-600/30 -top-40 -left-24" }),
			/* @__PURE__ */ jsx("div", { className: "glow w-[380px] h-[380px] bg-cyan-400/15 top-10 right-0" }),
			/* @__PURE__ */ jsx("div", {
				className: "relative max-w-[1200px] mx-auto px-5 sm:px-8",
				children: /* @__PURE__ */ jsxs(Reveal, { children: [
					eyebrow && /* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-bold text-cyan-300",
						children: [/* @__PURE__ */ jsx("span", { className: "w-6 h-px bg-cyan-300" }), eyebrow]
					}),
					/* @__PURE__ */ jsxs("h1", {
						className: "font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight !text-white mt-5 max-w-3xl leading-[1.08]",
						children: [
							title,
							" ",
							highlight && /* @__PURE__ */ jsx("span", {
								className: "text-gradient-hero",
								children: highlight
							})
						]
					}),
					children && /* @__PURE__ */ jsx("div", {
						className: "text-base sm:text-lg leading-relaxed text-slate-400 mt-6 max-w-2xl space-y-4",
						children
					})
				] })
			})
		]
	});
}
// src/pages/Services.jsx
var SLUG_FOR = {
	web: "web-development",
	ai: "ai-development",
	blockchain: "blockchain-development",
	seo: "seo",
	ppc: "ppc",
	smm: "social-media-marketing",
	ecommerce: "ecommerce-development"
};
function Services() {
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "services-page",
		children: [
			/* @__PURE__ */ jsx(Seo, { path: "/services" }),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Our Expertise",
				title: "Full-stack growth, from",
				highlight: "code to customers",
				testid: "services-hero",
				children: /* @__PURE__ */ jsx("p", { children: "Every service your business needs to build, launch and scale — delivered by one accountable team." })
			}),
			/* @__PURE__ */ jsx("div", {
				className: "sticky top-16 sm:top-20 z-30 bg-white/90 backdrop-blur border-b border-slate-200",
				"data-testid": "services-subnav",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8 flex gap-2 overflow-x-auto py-3",
					children: SERVICES.map((s) => /* @__PURE__ */ jsx("a", {
						href: `#${s.id}`,
						className: "shrink-0 rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-colors duration-200",
						children: s.title.split(" & ")[0].replace("Search Engine Optimization", "SEO").replace("PPC", "PPC & Ads")
					}, s.id))
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16 sm:py-24 bg-white",
				"data-testid": "services-detail",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6",
					children: SERVICES.map((s, i) => /* @__PURE__ */ jsx(Reveal, {
						delay: i % 2 * .05,
						children: /* @__PURE__ */ jsxs("div", {
							id: s.id,
							className: "card-lift scroll-mt-40 rounded-2xl bg-white border border-slate-200 p-8 h-full flex flex-col",
							"data-testid": `service-detail-${s.id}`,
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-start justify-between",
									children: [/* @__PURE__ */ jsx("span", {
										className: "w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-600/20",
										children: /* @__PURE__ */ jsx(s.icon, { className: "w-6 h-6 text-white" })
									}), /* @__PURE__ */ jsxs("span", {
										className: "font-heading text-xs font-bold text-slate-300 tracking-widest",
										children: ["0", i + 1]
									})]
								}),
								/* @__PURE__ */ jsx("h2", {
									className: "font-heading text-2xl font-bold text-[#0B1739] mt-6",
									children: s.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-sm sm:text-base text-slate-500 leading-relaxed mt-3",
									children: s.description
								}),
								/* @__PURE__ */ jsx("ul", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 mt-6 mb-8",
									children: s.items.map((item) => /* @__PURE__ */ jsxs("li", {
										className: "flex items-start gap-2 text-sm text-slate-600",
										children: [/* @__PURE__ */ jsx(Check, { className: "w-4 h-4 text-cyan-500 shrink-0 mt-0.5" }), item]
									}, item))
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-auto",
									children: /* @__PURE__ */ jsx(Button, {
										asChild: true,
										variant: "outline",
										className: "rounded-full bg-white hover:bg-slate-50 border-slate-300 text-[#0B1739] min-h-11",
										"data-testid": `service-cta-${s.id}`,
										children: /* @__PURE__ */ jsxs(Link, {
											to: `/services/${SLUG_FOR[s.id]}`,
											children: ["Enquire about this ", /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 w-4 h-4" })]
										})
									})
								})
							]
						})
					}, s.id))
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "pb-16 sm:pb-24 bg-white",
				"data-testid": "services-strip",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl overflow-hidden border border-slate-200 relative h-72",
						children: [/* @__PURE__ */ jsx("img", {
							src: "/sl-hero.webp",
							alt: "Artificial intelligence concept",
							className: "w-full h-full object-cover",
							loading: "lazy",
							width: "1200",
							height: "675"
						}), /* @__PURE__ */ jsx("div", {
							className: "absolute inset-0 bg-gradient-to-t from-[#0B1739]/80 to-transparent flex items-end p-6",
							children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-300",
								children: "AI Development"
							}), /* @__PURE__ */ jsx("div", {
								className: "font-heading font-bold text-lg text-white mt-1",
								children: "Chatbots, ML models & automation"
							})] })
						})]
					}) }), /* @__PURE__ */ jsx(Reveal, {
						delay: .08,
						children: /* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl overflow-hidden border border-slate-200 relative h-72",
							children: [/* @__PURE__ */ jsx("img", {
								src: "/sl-blockchain.webp",
								alt: "Blockchain network concept",
								className: "w-full h-full object-cover",
								loading: "lazy",
								width: "1200",
								height: "675"
							}), /* @__PURE__ */ jsx("div", {
								className: "absolute inset-0 bg-gradient-to-t from-[#0B1739]/80 to-transparent flex items-end p-6",
								children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-300",
									children: "Blockchain Development"
								}), /* @__PURE__ */ jsx("div", {
									className: "font-heading font-bold text-lg text-white mt-1",
									children: "Smart contracts, dApps & Web3"
								})] })
							})]
						})
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16 sm:py-24 bg-[#F5F8FF]",
				"data-testid": "services-industries",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8",
					children: [/* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx("span", {
						className: "text-xs tracking-[0.25em] uppercase font-bold text-blue-600",
						children: "Industries We Serve"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-4 max-w-2xl",
						children: "Sector-specific strategies that convert"
					})] }), /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14",
						children: INDUSTRIES.map((ind, i) => /* @__PURE__ */ jsx(Reveal, {
							delay: i * .05,
							children: /* @__PURE__ */ jsxs("div", {
								className: "card-lift rounded-2xl bg-white border border-slate-200 p-7 h-full",
								"data-testid": `services-industry-${i}`,
								children: [
									/* @__PURE__ */ jsx(ind.icon, { className: "w-8 h-8 text-blue-600" }),
									/* @__PURE__ */ jsx("h3", {
										className: "font-heading text-lg font-semibold text-[#0B1739] mt-4",
										children: ind.name
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-sm text-slate-500 leading-relaxed mt-2",
										children: ind.detail
									})
								]
							})
						}, ind.name))
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-20 sm:py-28 bg-white",
				"data-testid": "services-approach",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start",
					children: [/* @__PURE__ */ jsxs(Reveal, { children: [
						/* @__PURE__ */ jsx("span", {
							className: "text-xs tracking-[0.25em] uppercase font-bold text-blue-600",
							children: "How We Work"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-4",
							children: "One team, from first sketch to live product"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-500 leading-relaxed mt-5",
							children: "Most businesses outgrow the patchwork approach — a freelancer for the website, another vendor for ads, a third for anything technical. Every handover loses context, and nobody owns the final result. We built SL Launchers to remove that friction: strategy, design, engineering and marketing sit in one team, so the people who plan your project are the same people who build and grow it."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-500 leading-relaxed mt-4",
							children: "That structure matters most when a project spans more than one discipline. A new website rarely succeeds on design alone — it needs to rank, convert and connect to the systems your business already runs on. Because our developers work alongside our marketing specialists from day one, those requirements are designed in from the start rather than bolted on afterwards."
						})
					] }), /* @__PURE__ */ jsx(Reveal, {
						delay: .1,
						children: /* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl bg-[#F5F8FF] border border-slate-200 p-8",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "font-heading text-lg font-bold text-[#0B1739]",
								children: "What you can expect"
							}), /* @__PURE__ */ jsx("ul", {
								className: "mt-5 space-y-4",
								children: [
									"A dedicated point of contact from discovery through launch",
									"Clear scope, timeline and pricing agreed before any work begins",
									"Regular progress updates in plain language, not technical jargon",
									"Transparent reporting on what was delivered and what it achieved",
									"Support and maintenance options for after your project goes live"
								].map((t) => /* @__PURE__ */ jsxs("li", {
									className: "flex items-start gap-3 text-sm text-slate-600",
									children: [/* @__PURE__ */ jsx(Check, { className: "w-4 h-4 text-cyan-500 shrink-0 mt-0.5" }), t]
								}, t))
							})]
						})
					})]
				})
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "relative py-20 sm:py-28 bg-ink overflow-hidden",
				"data-testid": "services-cta",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
					/* @__PURE__ */ jsx("div", { className: "glow w-[460px] h-[460px] bg-blue-600/25 left-1/2 -translate-x-1/2 -top-20" }),
					/* @__PURE__ */ jsx("div", {
						className: "relative max-w-3xl mx-auto px-5 sm:px-8 text-center",
						children: /* @__PURE__ */ jsxs(Reveal, { children: [
							/* @__PURE__ */ jsx("h2", {
								className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight !text-white",
								children: "Not sure which service is right for you?"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-base sm:text-lg text-slate-400 mt-5",
								children: "Tell us what you're trying to achieve and we'll identify the right mix for your goals and budget. There's no obligation — the first conversation is about understanding your business, not selling you something you don't need."
							}),
							/* @__PURE__ */ jsx(Button, {
								asChild: true,
								size: "lg",
								className: "mt-8 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-8 min-h-12 shadow-lg shadow-blue-600/30",
								"data-testid": "services-cta-button",
								children: /* @__PURE__ */ jsxs(Link, {
									to: "/contact",
									children: ["Discuss Your Project ", /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 w-4 h-4" })]
								})
							})
						] })
					})
				]
			})
		]
	});
}
// src/pages/Blog.jsx
var API$1 = `https://sl-launchers-ai--5juga99h.preview.emergentagent.com/api`;
function Blog() {
	const [email, setEmail] = useState("");
	const [sending, setSending] = useState(false);
	const featured = BLOG_POSTS.find((p) => p.featured);
	const rest = BLOG_POSTS.filter((p) => !p.featured);
	const subscribe = async (e) => {
		e.preventDefault();
		if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			toast.error("Please enter a valid email address.");
			return;
		}
		setSending(true);
		try {
			await axios.post(`${API$1}/newsletter`, { email });
			reportConversion("SIGNUP");
			toast.success("You're subscribed. Welcome aboard.");
			setEmail("");
		} catch {
			toast.error("Something went wrong subscribing. Please try again.");
		} finally {
			setSending(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "blog-page",
		children: [
			/* @__PURE__ */ jsx(Seo, { path: "/blog" }),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Insights",
				title: "Strategic insights for",
				highlight: "digital growth",
				testid: "blog-hero",
				children: /* @__PURE__ */ jsx("p", { children: "Industry trends, practical guides and what's next in software, AI, blockchain and digital marketing." })
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16 bg-white",
				"data-testid": "blog-featured",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8",
					children: /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsx(Link, {
						to: `/blog/${featured.slug}`,
						className: "block",
						"data-testid": "featured-post-link",
						children: /* @__PURE__ */ jsxs("div", {
							className: "card-lift rounded-2xl bg-white border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-2",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "relative min-h-64 lg:min-h-0 bg-ink overflow-hidden",
								children: [/* @__PURE__ */ jsx("img", {
									src: "/sl-hero.webp",
									alt: "SL Launchers journal — software, AI and marketing insights",
									className: "absolute inset-0 w-full h-full object-cover opacity-80",
									loading: "lazy",
									width: "1200",
									height: "675"
								}), /* @__PURE__ */ jsx("span", {
									className: "absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B1739]",
									children: "Featured"
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "p-8 sm:p-10",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-600",
										children: featured.category
									}),
									/* @__PURE__ */ jsx("h2", {
										className: "font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1739] mt-3",
										"data-testid": "featured-post-title",
										children: featured.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-sm sm:text-base text-slate-500 leading-relaxed mt-4",
										children: featured.excerpt
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-4 mt-6 text-xs text-slate-400",
										children: [/* @__PURE__ */ jsx("span", { children: featured.date }), /* @__PURE__ */ jsxs("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ jsx(Clock, { className: "w-3.5 h-3.5" }),
												" ",
												featured.readTime
											]
										})]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center gap-1.5 text-sm text-blue-600 font-medium mt-5",
										children: ["Read article ", /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
									})
								]
							})]
						})
					}) })
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "pb-20 sm:pb-28 bg-white",
				"data-testid": "blog-grid",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6",
					children: rest.map((p, i) => /* @__PURE__ */ jsx(Reveal, {
						delay: i * .05,
						children: /* @__PURE__ */ jsx(Link, {
							to: `/blog/${p.slug}`,
							className: "block h-full",
							"data-testid": `blog-card-${p.slug}`,
							children: /* @__PURE__ */ jsxs("div", {
								className: "card-lift rounded-2xl bg-white border border-slate-200 p-8 h-full flex flex-col",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-600",
										children: p.category
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "font-heading text-xl font-bold text-[#0B1739] mt-3",
										children: p.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-sm text-slate-500 leading-relaxed mt-3 mb-6",
										children: p.excerpt
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-auto flex items-center gap-4 text-xs text-slate-400",
										children: [/* @__PURE__ */ jsx("span", { children: p.date }), /* @__PURE__ */ jsxs("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ jsx(Clock, { className: "w-3.5 h-3.5" }),
												" ",
												p.readTime
											]
										})]
									})
								]
							})
						})
					}, p.slug))
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-20 sm:py-28 bg-[#F5F8FF]",
				"data-testid": "newsletter-section",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-2xl mx-auto px-5 sm:px-8 text-center",
					children: /* @__PURE__ */ jsxs(Reveal, { children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739]",
							children: "Get growth insights in your inbox"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-500 mt-4",
							children: "One practical email a month on software, AI, blockchain and marketing. No spam."
						}),
						/* @__PURE__ */ jsxs("form", {
							onSubmit: subscribe,
							className: "flex flex-col sm:flex-row gap-3 mt-8 max-w-md mx-auto",
							"data-testid": "newsletter-form",
							noValidate: true,
							children: [/* @__PURE__ */ jsx(Input, {
								type: "email",
								placeholder: "Your email address",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								className: "bg-white border-slate-200 focus:border-blue-500 h-12 text-[#0B1739] placeholder:text-slate-400 flex-1",
								"data-testid": "newsletter-email-input"
							}), /* @__PURE__ */ jsxs(Button, {
								type: "submit",
								disabled: sending,
								className: "h-12 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-6",
								"data-testid": "newsletter-submit-button",
								children: [
									sending ? "Subscribing..." : "Subscribe",
									" ",
									/* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
								]
							})]
						})
					] })
				})
			})
		]
	});
}
// src/pages/BlogPost.jsx
function BlogPost() {
	const { slug } = useParams();
	const post = BLOG_POSTS.find((p) => p.slug === slug);
	if (!post) return /* @__PURE__ */ jsx(Navigate, {
		to: "/blog",
		replace: true
	});
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "blog-post-page",
		children: [
			/* @__PURE__ */ jsx(Seo, {
				title: post.title,
				description: post.excerpt,
				path: `/blog/${post.slug}`
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "relative overflow-hidden bg-ink pt-32 sm:pt-40 pb-14 sm:pb-20",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
					/* @__PURE__ */ jsx("div", { className: "glow w-[420px] h-[420px] bg-blue-600/25 -top-40 -left-24" }),
					/* @__PURE__ */ jsx("div", {
						className: "relative max-w-3xl mx-auto px-5 sm:px-8",
						children: /* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsxs(Link, {
							to: "/blog",
							className: "inline-flex items-center gap-2 text-sm text-cyan-300 font-medium hover:text-white transition-colors duration-200",
							"data-testid": "back-to-blog",
							children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4" }), " Back to Blog"]
						}), /* @__PURE__ */ jsxs("div", {
							className: "mt-8",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-300",
									children: post.category
								}),
								/* @__PURE__ */ jsx("h1", {
									className: "font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight !text-white mt-4 leading-[1.15]",
									"data-testid": "post-title",
									children: post.title
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-4 mt-5 text-sm text-slate-400",
									children: [
										/* @__PURE__ */ jsx("span", { children: post.author }),
										/* @__PURE__ */ jsx("span", { children: "·" }),
										/* @__PURE__ */ jsx("time", {
											dateTime: post.datePublished,
											children: post.date
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ jsx(Clock, { className: "w-4 h-4" }),
												" ",
												post.readTime
											]
										})
									]
								}),
								post.image && /* @__PURE__ */ jsx("img", {
									src: post.image,
									alt: post.imageAlt,
									className: "w-full h-64 object-cover rounded-lg mt-8",
									width: "1200",
									height: post.image.includes("office") ? 800 : 675,
									loading: "eager"
								})
							]
						})] })
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16 sm:py-20 bg-white",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-3xl mx-auto px-5 sm:px-8",
					children: [
						post.content.map((block, i) => /* @__PURE__ */ jsx(Reveal, {
							delay: i * .04,
							children: /* @__PURE__ */ jsxs("div", {
								className: i === 0 ? "" : "mt-10",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "font-heading text-xl sm:text-2xl font-bold text-[#0B1739]",
									children: block.heading
								}), /* @__PURE__ */ jsx("p", {
									className: "text-base text-slate-500 leading-relaxed mt-4",
									children: block.body
								})]
							})
						}, i)),
						/* @__PURE__ */ jsx(Reveal, {
							delay: .1,
							children: /* @__PURE__ */ jsxs("div", {
								className: "mt-10",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "font-heading text-xl sm:text-2xl font-bold text-[#0B1739]",
									children: "Related services"
								}), /* @__PURE__ */ jsx("div", {
									className: "flex flex-wrap gap-3 mt-4",
									children: post.serviceSlug && /* @__PURE__ */ jsxs(Link, {
										to: `/services/${post.serviceSlug}`,
										className: "text-sm font-semibold text-blue-600 hover:text-blue-500 border border-blue-200 rounded-full px-4 py-2",
										children: [
											post.serviceName,
											" ",
											/* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5 inline" })
										]
									})
								})]
							})
						}),
						post.relatedPosts?.length > 0 && /* @__PURE__ */ jsx(Reveal, {
							delay: .12,
							children: /* @__PURE__ */ jsxs("div", {
								className: "mt-10",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "font-heading text-xl sm:text-2xl font-bold text-[#0B1739]",
									children: "Related reading"
								}), /* @__PURE__ */ jsx("div", {
									className: "flex flex-wrap gap-3 mt-4",
									children: post.relatedPosts.map((slug) => {
										const rel = BLOG_POSTS.find((p) => p.slug === slug);
										return rel ? /* @__PURE__ */ jsx(Link, {
											to: `/blog/${slug}`,
											className: "text-sm font-semibold text-blue-600 hover:text-blue-500 border border-blue-200 rounded-full px-4 py-2",
											children: rel.title
										}, slug) : null;
									})
								})]
							})
						}),
						/* @__PURE__ */ jsx(Reveal, {
							delay: .1,
							children: /* @__PURE__ */ jsxs("div", {
								className: "mt-10",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "font-heading text-xl sm:text-2xl font-bold text-[#0B1739]",
									children: "Keep reading"
								}), /* @__PURE__ */ jsx("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4",
									children: post.related?.map((r) => /* @__PURE__ */ jsxs(Link, {
										to: `/blog/${r.slug}`,
										className: "card-lift rounded-xl bg-white border border-slate-200 p-5 block",
										"data-testid": `related-${r.slug}`,
										children: [/* @__PURE__ */ jsx("span", {
											className: "text-xs tracking-[0.2em] uppercase font-bold text-cyan-600",
											children: r.category
										}), /* @__PURE__ */ jsx("h3", {
											className: "font-heading text-base font-semibold text-[#0B1739] mt-2",
											children: r.title
										})]
									}, r.slug))
								})]
							})
						}),
						/* @__PURE__ */ jsx(Reveal, {
							delay: .1,
							children: /* @__PURE__ */ jsxs("div", {
								className: "mt-14 rounded-xl bg-[#F3F7FF] border border-slate-200 p-8 text-center",
								"data-testid": "post-cta",
								children: [
									/* @__PURE__ */ jsx("h3", {
										className: "font-heading text-xl font-bold text-[#0B1739]",
										children: "Ready to put this into practice?"
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-sm text-slate-500 mt-2",
										children: "Talk to our team about your next project — development, AI, blockchain or growth."
									}),
									/* @__PURE__ */ jsxs(Link, {
										to: "/contact",
										className: "inline-flex items-center gap-2 mt-5 rounded-md bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 text-sm font-semibold transition-colors duration-200 min-h-11",
										"data-testid": "post-cta-button",
										children: ["Discuss Your Project ", /* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4 rotate-180" })]
									})
								]
							})
						})
					]
				})
			})
		]
	});
}
// src/pages/Contact.jsx
function Contact() {
	const [params] = useSearchParams();
	const service = params.get("service") || "";
	const channels = [
		{
			icon: Mail,
			label: "Email us",
			value: CONTACT.email,
			href: `mailto:${CONTACT.email}`,
			testid: "contact-email"
		},
		{
			icon: Phone,
			label: "Call us",
			value: CONTACT.phone,
			href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
			testid: "contact-phone"
		},
		{
			icon: MessageCircle,
			label: "WhatsApp",
			value: "Chat with us now",
			href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hi SL Launchers, I'd like to discuss a project.")}`,
			testid: "contact-whatsapp"
		},
		{
			icon: MapPin,
			label: "Location",
			value: CONTACT.location,
			testid: "contact-location"
		}
	];
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "contact-page",
		children: [
			/* @__PURE__ */ jsx(Seo, { path: "/contact" }),
			/* @__PURE__ */ jsxs(PageHero, {
				eyebrow: "Contact",
				title: "Let's build something",
				highlight: "great together",
				testid: "contact-hero",
				children: [/* @__PURE__ */ jsx("p", { children: "Tell us about your project and we'll respond within one business day with clear next steps — whether it's a new website, a custom application, AI automation, a blockchain platform or a growth campaign." }), /* @__PURE__ */ jsx("p", {
					className: "text-base",
					children: "Every enquiry is read by a member of our team, not a call centre. If we're not the right fit, we'll tell you honestly and point you in the right direction."
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "bg-[#F5F8FF] pb-20 sm:pb-28",
				"data-testid": "contact-body",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 lg:grid-cols-5 gap-8 pt-14",
						children: [/* @__PURE__ */ jsx("div", {
							className: "lg:col-span-2 space-y-4",
							children: channels.map((c, i) => /* @__PURE__ */ jsx(Reveal, {
								delay: i * .05,
								children: c.href ? /* @__PURE__ */ jsxs("a", {
									href: c.href,
									target: c.href.startsWith("http") ? "_blank" : void 0,
									rel: c.href.startsWith("http") ? "noopener noreferrer" : void 0,
									className: "card-lift flex items-center gap-4 rounded-2xl bg-white border border-slate-200 p-5",
									"data-testid": c.testid,
									children: [/* @__PURE__ */ jsx("span", {
										className: "w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ jsx(c.icon, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
										className: "block text-xs text-slate-400",
										children: c.label
									}), /* @__PURE__ */ jsx("span", {
										className: "block text-sm font-medium text-[#0B1739] mt-0.5",
										children: c.value
									})] })]
								}) : /* @__PURE__ */ jsxs("div", {
									className: "card-lift flex items-center gap-4 rounded-2xl bg-white border border-slate-200 p-5",
									"data-testid": c.testid,
									children: [/* @__PURE__ */ jsx("span", {
										className: "w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ jsx(c.icon, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
										className: "block text-xs text-slate-400",
										children: c.label
									}), /* @__PURE__ */ jsx("span", {
										className: "block text-sm font-medium text-[#0B1739] mt-0.5",
										children: c.value
									})] })]
								})
							}, c.label))
						}), /* @__PURE__ */ jsx(Reveal, {
							delay: .12,
							className: "lg:col-span-3",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 shadow-xl shadow-blue-900/5",
								"data-testid": "contact-form-card",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "font-heading text-2xl font-bold text-[#0B1739] mb-6",
									children: "Tell us about your project"
								}), /* @__PURE__ */ jsx(EnquiryForm, { defaultService: service })]
							})
						})]
					})
				})
			})
		]
	});
}
// src/pages/Privacy.jsx
function Privacy() {
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "privacy-page",
		children: [
			/* @__PURE__ */ jsx(Seo, { path: "/privacy" }),
			/* @__PURE__ */ jsxs("section", {
				className: "relative overflow-hidden bg-ink pt-32 sm:pt-40 pb-14 sm:pb-16",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid" }),
					/* @__PURE__ */ jsx("div", { className: "glow w-[420px] h-[420px] bg-blue-600/25 -top-40 -left-24" }),
					/* @__PURE__ */ jsx("div", {
						className: "relative max-w-3xl mx-auto px-5 sm:px-8",
						children: /* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx("h1", {
							className: "font-heading text-4xl sm:text-5xl font-bold tracking-tight !text-white",
							children: "Privacy Policy"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-400 mt-4",
							children: "Last updated: November 2026"
						})] })
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16 sm:py-20 bg-white",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-3xl mx-auto px-5 sm:px-8 space-y-10",
					children: [
						{
							h: "What we collect",
							p: "When you contact us through our forms, we collect your name, email address, phone number, company name and the project details you choose to share. We use this only to respond to your inquiry and discuss potential work together."
						},
						{
							h: "How we use it",
							p: "We use your details to reply to your message, prepare a proposal if you ask for one, and — only if you subscribe — send occasional updates about our services. We do not sell your information or share it with third parties for their marketing."
						},
						{
							h: "Analytics",
							p: "We use privacy-respecting analytics to understand how visitors use the site — which pages are read and where visitors come from — so we can improve it. This collects aggregated usage information, not personal profiles."
						},
						{
							h: "Your choices",
							p: "You can ask us at any time to see, correct or delete the information we hold about you. Contact us at the address below and we will respond promptly."
						},
						{
							h: "Contact",
							p: `Questions about this policy or your data? Email us at ${CONTACT.email}.`
						}
					].map((s, i) => /* @__PURE__ */ jsx(Reveal, {
						delay: i * .03,
						children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-heading text-xl font-bold text-[#0B1739]",
							children: s.h
						}), /* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-500 leading-relaxed mt-3",
							children: s.p
						})] })
					}, i))
				})
			})
		]
	});
}
// src/pages/Book.jsx
var perks = [
	{
		icon: Clock,
		title: "30 minutes, free",
		text: "A focused call about your goals — no sales pitch."
	},
	{
		icon: Video,
		title: "Google Meet",
		text: "The Meet link arrives in your calendar invite instantly."
	},
	{
		icon: Globe2,
		title: "Your time zone",
		text: "Times are shown in your local time automatically."
	},
	{
		icon: CalendarCheck,
		title: "Clear next steps",
		text: "You leave with a plan, timeline and rough budget."
	}
];
function Book() {
	const [iframeLoaded, setIframeLoaded] = useState(false);
	useEffect(() => {
		trackBookingPageView();
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "book-page",
		children: [
			/* @__PURE__ */ jsx(Seo, { path: "/book" }),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Book a call",
				title: "Pick a time that",
				highlight: "works for you",
				testid: "book-hero",
				compact: true,
				children: /* @__PURE__ */ jsx("p", { children: "Choose a slot below and you'll get a calendar invite with a Google Meet link straight away." })
			}),
			/* @__PURE__ */ jsx("section", {
				className: "bg-[#F5F8FF] pb-20 sm:pb-28",
				"data-testid": "book-body",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-8 pt-14",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "space-y-4",
						children: [perks.map((p, i) => /* @__PURE__ */ jsx(Reveal, {
							delay: i * .05,
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex gap-4 rounded-2xl bg-white border border-slate-200 p-5",
								children: [/* @__PURE__ */ jsx("span", {
									className: "w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center",
									children: /* @__PURE__ */ jsx(p.icon, { className: "w-5 h-5 text-white" })
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
									className: "font-heading text-base font-semibold",
									children: p.title
								}), /* @__PURE__ */ jsx("p", {
									className: "text-sm text-slate-500 mt-1",
									children: p.text
								})] })]
							})
						}, p.title)), /* @__PURE__ */ jsx(Reveal, {
							delay: .25,
							children: /* @__PURE__ */ jsxs("div", {
								className: "text-sm text-slate-500 px-1 pt-2 space-y-3",
								children: [/* @__PURE__ */ jsx("p", { children: "Prefer to book another way?" }), /* @__PURE__ */ jsxs("div", {
									className: "flex flex-col gap-2.5",
									children: [
										/* @__PURE__ */ jsxs("a", {
											href: BOOKING_URL,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-500",
											"data-testid": "book-open-new-tab-side",
											children: [/* @__PURE__ */ jsx(ExternalLink, { className: "w-4 h-4" }), " Open booking calendar in a new tab"]
										}),
										/* @__PURE__ */ jsxs("a", {
											href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hi SL Launchers, I'd like to book a call.")}`,
											target: "_blank",
											rel: "noopener noreferrer",
											onClick: trackWhatsAppClick,
											className: "inline-flex items-center gap-2 font-semibold text-[#1faa53] hover:text-[#25D366]",
											"data-testid": "book-whatsapp",
											children: [/* @__PURE__ */ jsx(MessageCircle, { className: "w-4 h-4" }), " Message us on WhatsApp"]
										}),
										/* @__PURE__ */ jsxs("a", {
											href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
											onClick: trackPhoneClick,
											className: "inline-flex items-center gap-2 font-semibold text-[#0B1739] hover:text-blue-600",
											"data-testid": "book-phone",
											children: [
												/* @__PURE__ */ jsx(Phone, { className: "w-4 h-4" }),
												" Call ",
												CONTACT.phone
											]
										})
									]
								})]
							})
						})]
					}), /* @__PURE__ */ jsx(Reveal, {
						delay: .1,
						children: /* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl bg-white border border-slate-200 shadow-xl shadow-blue-900/5 overflow-hidden",
							"data-testid": "booking-widget",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "relative",
								children: [!iframeLoaded && /* @__PURE__ */ jsxs("div", {
									className: "absolute inset-0 h-[720px] flex flex-col items-center justify-center gap-3 text-slate-400 bg-white",
									"data-testid": "booking-loading",
									children: [/* @__PURE__ */ jsx(Loader2, { className: "w-8 h-8 animate-spin text-blue-600" }), /* @__PURE__ */ jsx("p", {
										className: "text-sm",
										children: "Loading the booking calendar…"
									})]
								}), /* @__PURE__ */ jsx("iframe", {
									src: `${BOOKING_URL}?gv=true`,
									title: "Book a call with SL Launchers",
									className: "w-full h-[720px] border-0",
									loading: "lazy",
									onLoad: () => setIframeLoaded(true)
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "border-t border-slate-200 px-5 py-3 text-right",
								children: /* @__PURE__ */ jsxs("a", {
									href: BOOKING_URL,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600",
									"data-testid": "booking-open-new-tab",
									children: ["Open booking page in a new tab ", /* @__PURE__ */ jsx(ExternalLink, { className: "w-3.5 h-3.5" })]
								})
							})]
						})
					})]
				})
			})
		]
	});
}
// src/pages/About.jsx
function About() {
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "about-page",
		children: [
			/* @__PURE__ */ jsx(Seo, { path: "/about" }),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "About",
				title: "About SL Launchers",
				testid: "about-hero",
				children: /* @__PURE__ */ jsx("p", { children: "One accountable team delivering websites, AI automation and blockchain products for clients worldwide." })
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16 sm:py-20 bg-white",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-3xl mx-auto px-5 sm:px-8 space-y-10",
					children: [
						/* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-heading text-2xl font-bold text-[#0B1739]",
							children: "Who we are"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-500 leading-relaxed mt-4",
							children: "SL Launchers is a software house serving clients worldwide. We bring development and digital growth together in one team — websites and custom applications, AI automation, blockchain platforms, and the marketing that makes them pay off. The people who plan your project are the same people who build and grow it."
						})] }),
						/* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-heading text-2xl font-bold text-[#0B1739]",
							children: "Company details"
						}), /* @__PURE__ */ jsxs("ul", {
							className: "mt-4 space-y-3 text-base text-slate-600",
							children: [
								/* @__PURE__ */ jsxs("li", { children: [
									/* @__PURE__ */ jsx("strong", {
										className: "text-[#0B1739]",
										children: "Legal name:"
									}),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "text-amber-600 font-medium",
										children: "[TODO: registered company legal name]"
									})
								] }),
								/* @__PURE__ */ jsxs("li", { children: [
									/* @__PURE__ */ jsx("strong", {
										className: "text-[#0B1739]",
										children: "Location:"
									}),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "text-amber-600 font-medium",
										children: "[TODO: registered office city and country]"
									}),
									" ",
									"— we serve clients worldwide."
								] }),
								/* @__PURE__ */ jsxs("li", { children: [
									/* @__PURE__ */ jsx("strong", {
										className: "text-[#0B1739]",
										children: "Founder:"
									}),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "text-amber-600 font-medium",
										children: "[TODO: founder name]"
									})
								] }),
								/* @__PURE__ */ jsxs("li", { children: [
									/* @__PURE__ */ jsx("strong", {
										className: "text-[#0B1739]",
										children: "Team:"
									}),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "text-amber-600 font-medium",
										children: "[TODO: team size and key roles]"
									})
								] }),
								/* @__PURE__ */ jsxs("li", { children: [
									/* @__PURE__ */ jsx("strong", {
										className: "text-[#0B1739]",
										children: "Contact:"
									}),
									" ",
									CONTACT.email,
									" · ",
									CONTACT.phone
								] })
							]
						})] }),
						/* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-heading text-2xl font-bold text-[#0B1739]",
							children: "What we do"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-500 leading-relaxed mt-4",
							children: "Our services cover web design and software development, AI development and automation, blockchain development, search engine optimization, PPC and paid advertising, and social media marketing. Every engagement starts with understanding your business goals, then we build the shortest honest path to them."
						})] }),
						/* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
							className: "rounded-xl bg-[#F3F7FF] border border-slate-200 p-8 text-center",
							children: [
								/* @__PURE__ */ jsx("h3", {
									className: "font-heading text-xl font-bold text-[#0B1739]",
									children: "Ready to work together?"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-sm text-slate-500 mt-2",
									children: "Tell us about your project and we'll respond within one business day."
								}),
								/* @__PURE__ */ jsx(Button, {
									asChild: true,
									className: "mt-5 rounded-md bg-blue-600 hover:bg-blue-500 text-white min-h-11",
									"data-testid": "about-cta",
									children: /* @__PURE__ */ jsxs(Link, {
										to: "/contact",
										children: ["Discuss Your Project ", /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 w-4 h-4" })]
									})
								})
							]
						}) })
					]
				})
			}),
			/* @__PURE__ */ jsx(OwnBrands, { compact: true })
		]
	});
}
// src/pages/Terms.jsx
function Terms() {
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "terms-page",
		children: [
			/* @__PURE__ */ jsx(Seo, { path: "/terms" }),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Legal",
				title: "Terms of Service",
				testid: "terms-hero",
				children: /* @__PURE__ */ jsx("p", { children: "Last updated: November 2026" })
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-16 sm:py-20 bg-white",
				children: /* @__PURE__ */ jsx("div", {
					className: "max-w-3xl mx-auto px-5 sm:px-8 space-y-10",
					children: [
						{
							h: "1. About these terms",
							p: "These terms govern your use of the SL Launchers website and our services. By using this site or engaging us for work, you agree to these terms. If you don't agree, please don't use the site."
						},
						{
							h: "2. Our services",
							p: "SL Launchers provides web design and software development, AI development and automation, blockchain development, SEO, paid advertising and social media marketing. Specific project scope, deliverables, timelines and pricing are agreed in a written proposal or statement of work for each engagement."
						},
						{
							h: "3. Quotes and payment",
							p: "Quotes are provided in writing before work begins and are valid for 30 days unless stated otherwise. Payment terms are set out in each proposal — typically a deposit before work starts and the balance on completion or at agreed milestones. Late payment may pause work."
						},
						{
							h: "4. Client responsibilities",
							p: "You agree to provide accurate information, timely feedback and any materials (content, branding, access credentials) needed for the work. Delays in providing these may extend timelines. You confirm you own or have rights to any materials you supply to us."
						},
						{
							h: "5. Intellectual property",
							p: "On full payment, you own the deliverables we create for your project. We retain the right to reuse general techniques, know-how and non-confidential components, and to showcase the work in our portfolio unless you ask us not to in writing."
						},
						{
							h: "6. Warranties and liability",
							p: "We warrant that our work will be performed with reasonable skill and care. We are not liable for indirect or consequential losses, loss of profit, or issues caused by third-party services, hosting providers or changes made by others after handover. Our total liability is limited to the fees paid for the relevant work."
						},
						{
							h: "7. Website content",
							p: "The content on this website is for general information and does not constitute professional advice. We aim for accuracy but make no guarantee that the site is complete, current or error-free. We may update or change the site at any time."
						},
						{
							h: "8. Third-party links and tools",
							p: "Our site may link to third-party websites and tools (for example, our booking calendar). We are not responsible for their content, availability or privacy practices."
						},
						{
							h: "9. Changes to these terms",
							p: "We may update these terms from time to time. The version on this page is the current one, and material changes will be dated clearly above."
						},
						{
							h: "10. Contact",
							p: `Questions about these terms? Email us at ${CONTACT.email}.`
						}
					].map((s, i) => /* @__PURE__ */ jsx(Reveal, {
						delay: i * .02,
						children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-heading text-xl font-bold text-[#0B1739]",
							children: s.h
						}), /* @__PURE__ */ jsx("p", {
							className: "text-base text-slate-500 leading-relaxed mt-3",
							children: s.p
						})] })
					}, i))
				})
			})
		]
	});
}
// src/pages/ServiceDetail.jsx
function ServiceDetail() {
	const { slug } = useParams();
	const service = SERVICE_PAGES[slug];
	if (!service) return /* @__PURE__ */ jsx(Navigate, {
		to: "/services",
		replace: true
	});
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": `service-detail-page-${slug}`,
		children: [
			/* @__PURE__ */ jsx(Seo, { path: `/services/${slug}` }),
			/* @__PURE__ */ jsx(PageHero, {
				eyebrow: "Services",
				title: service.title,
				testid: "service-detail-hero",
				children: /* @__PURE__ */ jsx("p", { children: service.intro })
			}),
			(() => {
				const ctaBlock = /* @__PURE__ */ jsx("section", {
					className: "py-16 sm:py-24 bg-[#F3F7FF] border-t border-slate-200",
					"data-testid": "service-cta",
					children: /* @__PURE__ */ jsx("div", {
						className: "max-w-3xl mx-auto px-5 sm:px-8",
						children: /* @__PURE__ */ jsxs(Reveal, { children: [
							/* @__PURE__ */ jsxs("div", {
								className: "text-center",
								children: [/* @__PURE__ */ jsxs("h2", {
									className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739]",
									children: [
										"Ready to talk about ",
										service.short.toLowerCase(),
										"?"
									]
								}), /* @__PURE__ */ jsx("p", {
									className: "text-base sm:text-lg text-slate-500 mt-5",
									children: "Tell us about your project and we'll respond within one business day with clear next steps."
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-10 rounded-2xl bg-white border border-slate-200 shadow-xl shadow-blue-900/5 p-6 sm:p-10",
								children: /* @__PURE__ */ jsx(EnquiryForm, { defaultService: service.title })
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap justify-center items-center gap-3 mt-8 text-center",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-sm text-slate-500",
									children: "Prefer to talk first?"
								}), /* @__PURE__ */ jsx(Button, {
									asChild: true,
									size: "lg",
									variant: "outline",
									className: "rounded-md bg-white hover:bg-slate-50 border-slate-300 text-[#0B1739] px-8 min-h-12",
									"data-testid": "service-cta-book",
									children: /* @__PURE__ */ jsx(Link, {
										to: "/book",
										children: "Book a Free Call"
									})
								})]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "text-sm text-slate-400 mt-6 text-center",
								children: [
									"Or reach us directly at ",
									CONTACT.email,
									" · ",
									CONTACT.phone
								]
							})
						] })
					})
				}, "cta");
				const sectionsBlock = /* @__PURE__ */ jsx("section", {
					className: "py-16 sm:py-24 bg-white",
					"data-testid": "service-sections",
					children: /* @__PURE__ */ jsx("div", {
						className: "max-w-[1200px] mx-auto px-5 sm:px-8",
						children: /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-8",
							children: service.sections.map((s, i) => /* @__PURE__ */ jsx(Reveal, {
								delay: i * .05,
								children: /* @__PURE__ */ jsxs("div", {
									className: "rounded-xl bg-white border border-slate-200 p-8 h-full",
									children: [/* @__PURE__ */ jsx("h2", {
										className: "font-heading text-2xl font-bold text-[#0B1739]",
										children: s.h
									}), /* @__PURE__ */ jsx("p", {
										className: "text-base text-slate-500 leading-relaxed mt-4",
										children: s.p
									})]
								})
							}, i))
						})
					})
				}, "sections");
				const deliverablesBlock = /* @__PURE__ */ jsx("section", {
					className: "py-16 sm:py-24 bg-[#F3F7FF] border-y border-slate-200",
					"data-testid": "service-deliverables",
					children: /* @__PURE__ */ jsxs("div", {
						className: "max-w-[1200px] mx-auto px-5 sm:px-8",
						children: [/* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx("span", {
							className: "text-xs tracking-[0.25em] uppercase font-bold text-blue-600",
							children: "What You Get"
						}), /* @__PURE__ */ jsx("h2", {
							className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-4",
							children: "Deliverables"
						})] }), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mt-10 max-w-3xl",
							children: service.deliverables.map((d) => /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ jsx(Check, { className: "w-5 h-5 text-cyan-500 shrink-0 mt-0.5" }), /* @__PURE__ */ jsx("span", {
									className: "text-base text-slate-600",
									children: d
								})]
							}) }, d))
						})]
					})
				}, "deliverables");
				const faqBlock = /* @__PURE__ */ jsx("section", {
					className: "py-16 sm:py-24 bg-white",
					"data-testid": "service-faq",
					children: /* @__PURE__ */ jsxs("div", {
						className: "max-w-3xl mx-auto px-5 sm:px-8",
						children: [/* @__PURE__ */ jsxs(Reveal, { children: [/* @__PURE__ */ jsx("span", {
							className: "text-xs tracking-[0.25em] uppercase font-bold text-blue-600",
							children: "FAQ"
						}), /* @__PURE__ */ jsxs("h2", {
							className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-4",
							children: ["Common questions about ", service.short.toLowerCase()]
						})] }), /* @__PURE__ */ jsx(Reveal, {
							delay: .1,
							children: /* @__PURE__ */ jsx(Accordion, {
								type: "single",
								collapsible: true,
								className: "mt-10",
								"data-testid": "service-faq-accordion",
								children: service.faq.map((f, i) => /* @__PURE__ */ jsxs(AccordionItem, {
									value: `faq-${i}`,
									children: [/* @__PURE__ */ jsx(AccordionTrigger, {
										className: "text-left font-heading font-semibold text-[#0B1739]",
										children: f.q
									}), /* @__PURE__ */ jsx(AccordionContent, {
										className: "text-slate-500 leading-relaxed",
										children: f.a
									})]
								}, i))
							})
						})]
					})
				}, "faq");
				if (slug === "blockchain-development") return /* @__PURE__ */ jsxs(Fragment, { children: [
					deliverablesBlock,
					ctaBlock,
					sectionsBlock,
					faqBlock
				] });
				if (slug === "ecommerce-development") return /* @__PURE__ */ jsxs(Fragment, { children: [
					sectionsBlock,
					/* @__PURE__ */ jsx(OwnBrands, {}),
					deliverablesBlock,
					faqBlock,
					ctaBlock
				] });
				if (slug === "blockchain-development") return /* @__PURE__ */ jsxs(Fragment, { children: [
					deliverablesBlock,
					ctaBlock,
					sectionsBlock,
					faqBlock
				] });
				return /* @__PURE__ */ jsxs(Fragment, { children: [
					sectionsBlock,
					deliverablesBlock,
					faqBlock,
					ctaBlock
				] });
			})()
		]
	});
}
// src/pages/NotFound.jsx
function NotFound() {
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": "not-found-page",
		className: "min-h-[70vh] flex items-center",
		children: [typeof window !== "undefined" && /* @__PURE__ */ jsxs(Helmet, { children: [/* @__PURE__ */ jsx("title", { children: "Page Not Found | SL Launchers" }), /* @__PURE__ */ jsx("meta", {
			name: "robots",
			content: "noindex"
		})] }), /* @__PURE__ */ jsxs("div", {
			className: "max-w-2xl mx-auto px-5 sm:px-8 py-24 text-center",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "font-heading text-7xl sm:text-8xl font-black text-gradient-blue",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-6",
					children: "This page doesn't exist"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-base text-slate-500 mt-4",
					children: "The link may be broken or the page may have moved. Let's get you back on track."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap justify-center gap-4 mt-8",
					children: [/* @__PURE__ */ jsxs(Link, {
						to: "/",
						className: "inline-flex items-center gap-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 text-sm font-semibold min-h-11",
						"data-testid": "not-found-home",
						children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4" }), " Back to Home"]
					}), /* @__PURE__ */ jsxs(Link, {
						to: "/services",
						className: "inline-flex items-center gap-2 rounded-md bg-white hover:bg-slate-50 border border-slate-300 text-[#0B1739] px-6 py-3 text-sm font-semibold min-h-11",
						"data-testid": "not-found-services",
						children: ["Explore Services ", /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
					})]
				})
			]
		})]
	});
}
// src/pages/AdminLeads.jsx
var API = `https://sl-launchers-ai--5juga99h.preview.emergentagent.com/api`;
function fmt(iso) {
	if (!iso) return "—";
	const d = new Date(iso);
	return isNaN(d) ? iso : d.toLocaleString(void 0, {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function AdminLeads() {
	const [token, setToken] = useState(sessionStorage.getItem("admin_token") || "");
	const [authed, setAuthed] = useState(false);
	const [loading, setLoading] = useState(false);
	const [enquiries, setEnquiries] = useState([]);
	const [bookings, setBookings] = useState([]);
	const load = async (t) => {
		setLoading(true);
		try {
			const headers = { "X-Admin-Token": t };
			const [enq, bk] = await Promise.all([axios.get(`${API}/enquiries?limit=200`, { headers }), axios.get(`${API}/calendly-events?limit=200`, { headers })]);
			setEnquiries(enq.data);
			setBookings(bk.data.filter((b) => b.event === "invitee.created"));
			sessionStorage.setItem("admin_token", t);
			setAuthed(true);
		} catch {
			sessionStorage.removeItem("admin_token");
			setAuthed(false);
			toast.error("Wrong password, or the leads password is not set on the server yet.");
		} finally {
			setLoading(false);
		}
	};
	const submit = (e) => {
		e.preventDefault();
		if (token.trim()) load(token.trim());
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-[#F5F8FF] py-16 px-5",
		"data-testid": "admin-leads-page",
		children: [/* @__PURE__ */ jsx(Seo, {
			title: "Leads — SL Launchers",
			description: "Private leads view",
			noindex: true
		}), /* @__PURE__ */ jsxs("div", {
			className: "max-w-4xl mx-auto",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "font-heading text-3xl font-bold text-[#0B1739]",
					children: "Leads"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-500 mt-1 mb-8",
					children: "Private. Not linked anywhere public."
				}),
				!authed ? /* @__PURE__ */ jsxs("form", {
					onSubmit: submit,
					className: "max-w-sm rounded-2xl bg-white border border-slate-200 p-6 space-y-4",
					"data-testid": "admin-login-form",
					children: [
						/* @__PURE__ */ jsx("label", {
							htmlFor: "admin-token",
							className: "block text-sm font-medium text-[#0B1739]",
							children: "Password"
						}),
						/* @__PURE__ */ jsx(Input, {
							id: "admin-token",
							type: "password",
							value: token,
							onChange: (e) => setToken(e.target.value),
							placeholder: "Leads password",
							"data-testid": "admin-token-input"
						}),
						/* @__PURE__ */ jsx(Button, {
							type: "submit",
							disabled: loading,
							className: "w-full h-11 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-semibold",
							"data-testid": "admin-login-button",
							children: loading ? "Checking…" : "View leads"
						})
					]
				}) : /* @__PURE__ */ jsxs("div", {
					className: "space-y-10",
					children: [/* @__PURE__ */ jsxs("section", {
						"data-testid": "admin-enquiries",
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "font-heading text-xl font-bold text-[#0B1739] mb-3",
							children: [
								"Enquiries (",
								enquiries.length,
								")"
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "space-y-3",
							children: [enquiries.length === 0 && /* @__PURE__ */ jsx("p", {
								className: "text-sm text-slate-500",
								children: "No enquiries yet."
							}), enquiries.map((q) => /* @__PURE__ */ jsxs("div", {
								className: "rounded-xl bg-white border border-slate-200 p-4",
								"data-testid": `enquiry-row-${q.id}`,
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex flex-wrap items-baseline gap-x-3 gap-y-1",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "font-semibold text-[#0B1739]",
												children: q.name
											}),
											/* @__PURE__ */ jsx("a", {
												className: "text-sm text-blue-600",
												href: `mailto:${q.email}`,
												children: q.email
											}),
											q.phone && /* @__PURE__ */ jsx("a", {
												className: "text-sm text-slate-600",
												href: `tel:${q.phone}`,
												children: q.phone
											}),
											q.company && /* @__PURE__ */ jsx("span", {
												className: "text-sm text-slate-500",
												children: q.company
											}),
											q.scoring?.lead_tier && /* @__PURE__ */ jsx("span", {
												className: "text-xs font-semibold px-2 py-0.5 rounded-full bg-[#0B1739] text-white",
												children: q.scoring.lead_tier
											}),
											/* @__PURE__ */ jsx("span", {
												className: "ml-auto text-xs text-slate-400",
												children: fmt(q.created_at)
											})
										]
									}),
									q.service && /* @__PURE__ */ jsxs("p", {
										className: "text-xs text-slate-500 mt-1",
										children: ["Service: ", q.service]
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-sm text-slate-700 mt-2 whitespace-pre-wrap",
										children: q.message
									})
								]
							}, q.id))]
						})]
					}), /* @__PURE__ */ jsxs("section", {
						"data-testid": "admin-bookings",
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "font-heading text-xl font-bold text-[#0B1739] mb-3",
							children: [
								"Bookings (",
								bookings.length,
								")"
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "space-y-3",
							children: [bookings.length === 0 && /* @__PURE__ */ jsx("p", {
								className: "text-sm text-slate-500",
								children: "No confirmed bookings yet."
							}), bookings.map((b) => /* @__PURE__ */ jsxs("div", {
								className: "rounded-xl bg-white border border-slate-200 p-4",
								"data-testid": `booking-row-${b.id}`,
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-baseline gap-x-3 gap-y-1",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "font-semibold text-[#0B1739]",
											children: b.invitee_name || "—"
										}),
										b.invitee_email && /* @__PURE__ */ jsx("a", {
											className: "text-sm text-blue-600",
											href: `mailto:${b.invitee_email}`,
											children: b.invitee_email
										}),
										/* @__PURE__ */ jsx("span", {
											className: "ml-auto text-xs text-slate-400",
											children: fmt(b.event_start)
										})
									]
								}), b.meeting_url && /* @__PURE__ */ jsx("p", {
									className: "text-sm text-slate-600 mt-1 break-all",
									children: b.meeting_url
								})]
							}, b.id))]
						})]
					})]
				})
			]
		})]
	});
}
// src/App.jsx
function ScrollToTop() {
	const { pathname, hash } = useLocation();
	useEffect(() => {
		if (hash) {
			const el = document.querySelector(hash);
			if (el) {
				el.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
				return;
			}
		}
		window.scrollTo(0, 0);
	}, [pathname, hash]);
	return null;
}
function App() {
	return /* @__PURE__ */ jsxs("div", {
		className: "App",
		children: [
			/* @__PURE__ */ jsx(ScrollToTop, {}),
			/* @__PURE__ */ jsx(Navbar, {}),
			/* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsxs(Routes, { children: [
				/* @__PURE__ */ jsx(Route, {
					path: "/",
					element: /* @__PURE__ */ jsx(Home, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/services",
					element: /* @__PURE__ */ jsx(Services, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/services/:slug",
					element: /* @__PURE__ */ jsx(ServiceDetail, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/blog",
					element: /* @__PURE__ */ jsx(Blog, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/blog/:slug",
					element: /* @__PURE__ */ jsx(BlogPost, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/contact",
					element: /* @__PURE__ */ jsx(Contact, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/privacy",
					element: /* @__PURE__ */ jsx(Privacy, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/book",
					element: /* @__PURE__ */ jsx(Book, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/about",
					element: /* @__PURE__ */ jsx(About, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/terms",
					element: /* @__PURE__ */ jsx(Terms, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "*",
					element: /* @__PURE__ */ jsx(NotFound, {})
				})
			] }) }),
			/* @__PURE__ */ jsx(Footer, {}),
			/* @__PURE__ */ jsx(FloatingActions, {}),
			/* @__PURE__ */ jsx(MobileCtaBar, {}),
			/* @__PURE__ */ jsx(Toaster$1, {
				position: "top-center",
				richColors: true
			})
		]
	});
}
function AdminApp() {
	return /* @__PURE__ */ jsxs("div", {
		className: "App",
		children: [/* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(AdminLeads, {}) }), /* @__PURE__ */ jsx(Toaster$1, {
			position: "top-center",
			richColors: true
		})]
	});
}
function Root() {
	const { pathname } = useLocation();
	if (pathname.startsWith("/admin")) return /* @__PURE__ */ jsxs(Routes, { children: [/* @__PURE__ */ jsx(Route, {
		path: "/admin/leads",
		element: /* @__PURE__ */ jsx(AdminApp, {})
	}), /* @__PURE__ */ jsx(Route, {
		path: "*",
		element: /* @__PURE__ */ jsx(NotFound, {})
	})] });
	return /* @__PURE__ */ jsx(App, {});
}
// src/main-server.jsx
function render(url) {
	const queryClient = new QueryClient({ defaultOptions: { queries: {
		retry: false,
		staleTime: Infinity
	} } });
	const helmetContext = {};
	return {
		html: renderToString(/* @__PURE__ */ jsx(React.StrictMode, { children: /* @__PURE__ */ jsx(QueryClientProvider, {
			client: queryClient,
			children: /* @__PURE__ */ jsx(HelmetProvider, {
				context: helmetContext,
				children: /* @__PURE__ */ jsx(StaticRouter, {
					location: url,
					children: /* @__PURE__ */ jsx(Root, {})
				})
			})
		}) })),
		helmet: helmetContext.helmet
	};
}
export { render };

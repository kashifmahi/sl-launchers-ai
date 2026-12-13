import { ExternalLink } from "lucide-react";

// "Our own brands" proof section. Facts come only from the live brand sites.
const BRANDS = [
  {
    name: "CodeNatura.shop",
    url: "https://codenatura.shop",
    logo: "/codenatura-shop.jpg",
    logoAlt: "Code Natura logo",
    blurb:
      "A Himalayan shilajit brand for the UK market — resin, capsules and drops, lab-tested, with free UK delivery over a minimum order.",
  },
  {
    name: "CodeNatura.com",
    url: "https://codenatura.com",
    logo: "/codenatura-com.png",
    logoAlt: "Code Natura Europe logo",
    blurb:
      "The European sister store — premium Himalayan shilajit resin, lab-tested with 80+ minerals and no additives, shipping across Europe in six languages.",
  },
];

export default function OwnBrands({ compact = false }) {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-slate-200" data-testid="own-brands">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <span className="text-xs tracking-[0.25em] uppercase font-bold text-blue-600">Our own brands</span>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-4 max-w-2xl">
          We run our own stores. So we know what works.
        </h2>
        <p className="text-base sm:text-lg text-slate-500 mt-4 max-w-2xl">
          These e-commerce brands are built and run by our own team — the same platforms, tools and processes we use for clients.
        </p>
        <div className={`grid grid-cols-1 ${compact ? "" : "md:grid-cols-2"} gap-6 mt-10`}>
          {BRANDS.map((b) => (
            <a
              key={b.name}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-[#F5F8FF] border border-slate-200 overflow-hidden hover:shadow-lg hover:shadow-blue-900/10 transition-shadow duration-200"
              data-testid={`brand-${b.name.replace(/\./g, "-")}`}
            >
              <div className="aspect-[1200/630] bg-white overflow-hidden">
                <img
                  src={b.logo}
                  alt={b.logoAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width="1200"
                  height="630"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-[#0B1739]">{b.name}</span>
                  <ExternalLink className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">{b.blurb}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

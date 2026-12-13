import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import EnquiryForm from "../components/EnquiryForm";
import OwnBrands from "../components/OwnBrands";
import { Button } from "../components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { SERVICE_PAGES } from "../data/servicePages";
import { CONTACT } from "../data/content";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICE_PAGES[slug];
  if (!service) return <Navigate to="/services" replace />;

  return (
    <div data-testid={`service-detail-page-${slug}`}>
      <Seo path={`/services/${slug}`} />

      <PageHero
        eyebrow="Services"
        title={service.title}
        testid="service-detail-hero"
      >
        <p>{service.intro}</p>
      </PageHero>

      {(() => {
        const ctaBlock = (
          <section key="cta" className="py-16 sm:py-24 bg-[#F3F7FF] border-t border-slate-200" data-testid="service-cta">
            <div className="max-w-3xl mx-auto px-5 sm:px-8">
              <Reveal>
                <div className="text-center">
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739]">
                    Ready to talk about {service.short.toLowerCase()}?
                  </h2>
                  <p className="text-base sm:text-lg text-slate-500 mt-5">
                    Tell us about your project and we'll respond within one business day with clear next steps.
                  </p>
                </div>
                <div className="mt-10 rounded-2xl bg-white border border-slate-200 shadow-xl shadow-blue-900/5 p-6 sm:p-10">
                  <EnquiryForm defaultService={service.title} />
                </div>
                <div className="flex flex-wrap justify-center items-center gap-3 mt-8 text-center">
                  <span className="text-sm text-slate-500">Prefer to talk first?</span>
                  <Button asChild size="lg" variant="outline" className="rounded-md bg-white hover:bg-slate-50 border-slate-300 text-[#0B1739] px-8 min-h-12" data-testid="service-cta-book">
                    <Link to="/book">Book a Free Call</Link>
                  </Button>
                </div>
                <p className="text-sm text-slate-400 mt-6 text-center">
                  Or reach us directly at {CONTACT.email} · {CONTACT.phone}
                </p>
              </Reveal>
            </div>
          </section>
        );

        const sectionsBlock = (
          <section key="sections" className="py-16 sm:py-24 bg-white" data-testid="service-sections">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {service.sections.map((s, i) => (
                  <Reveal key={i} delay={i * 0.05}>
                    <div className="rounded-xl bg-white border border-slate-200 p-8 h-full">
                      <h2 className="font-heading text-2xl font-bold text-[#0B1739]">{s.h}</h2>
                      <p className="text-base text-slate-500 leading-relaxed mt-4">{s.p}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );

        const deliverablesBlock = (
          <section key="deliverables" className="py-16 sm:py-24 bg-[#F3F7FF] border-y border-slate-200" data-testid="service-deliverables">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <Reveal>
                <span className="text-xs tracking-[0.25em] uppercase font-bold text-blue-600">What You Get</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-4">
                  Deliverables
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mt-10 max-w-3xl">
                {service.deliverables.map((d) => (
                  <Reveal key={d}>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                      <span className="text-base text-slate-600">{d}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );

        const faqBlock = (
          <section key="faq" className="py-16 sm:py-24 bg-white" data-testid="service-faq">
            <div className="max-w-3xl mx-auto px-5 sm:px-8">
              <Reveal>
                <span className="text-xs tracking-[0.25em] uppercase font-bold text-blue-600">FAQ</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-4">
                  Common questions about {service.short.toLowerCase()}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <Accordion type="single" collapsible className="mt-10" data-testid="service-faq-accordion">
                  {service.faq.map((f, i) => (
                    <AccordionItem key={i} value={`faq-${i}`}>
                      <AccordionTrigger className="text-left font-heading font-semibold text-[#0B1739]">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-slate-500 leading-relaxed">
                        {f.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            </div>
          </section>
        );

        // Blockchain: deliverables + CTA/form higher, content sections lower (ad visitors already decided).
        if (slug === "blockchain-development") {
          return (
            <>
              {deliverablesBlock}
              {ctaBlock}
              {sectionsBlock}
              {faqBlock}
            </>
          );
        }
        if (slug === "ecommerce-development") {
          return (
            <>
              {sectionsBlock}
              <OwnBrands />
              {deliverablesBlock}
              {faqBlock}
              {ctaBlock}
            </>
          );
        }
        if (slug === "blockchain-development") {
          // Deliverables + CTA/form higher; long explainer sections lower (ad visitors already decided).
          return (
            <>
              {deliverablesBlock}
              {ctaBlock}
              {sectionsBlock}
              {faqBlock}
            </>
          );
        }
        return (
          <>
            {sectionsBlock}
            {deliverablesBlock}
            {faqBlock}
            {ctaBlock}
          </>
        );
      })()}
    </div>
  );
}

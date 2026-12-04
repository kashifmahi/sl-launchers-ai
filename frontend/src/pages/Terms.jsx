import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import { CONTACT } from "../data/content";

export default function Terms() {
  return (
    <div data-testid="terms-page">
      <Seo path="/terms" />

      <PageHero eyebrow="Legal" title="Terms of Service" testid="terms-hero">
        <p>Last updated: November 2026</p>
      </PageHero>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-10">
          {[
            {
              h: "1. About these terms",
              p: "These terms govern your use of the SL Launchers website and our services. By using this site or engaging us for work, you agree to these terms. If you don't agree, please don't use the site.",
            },
            {
              h: "2. Our services",
              p: "SL Launchers provides web design and software development, AI development and automation, blockchain development, SEO, paid advertising and social media marketing. Specific project scope, deliverables, timelines and pricing are agreed in a written proposal or statement of work for each engagement.",
            },
            {
              h: "3. Quotes and payment",
              p: "Quotes are provided in writing before work begins and are valid for 30 days unless stated otherwise. Payment terms are set out in each proposal — typically a deposit before work starts and the balance on completion or at agreed milestones. Late payment may pause work.",
            },
            {
              h: "4. Client responsibilities",
              p: "You agree to provide accurate information, timely feedback and any materials (content, branding, access credentials) needed for the work. Delays in providing these may extend timelines. You confirm you own or have rights to any materials you supply to us.",
            },
            {
              h: "5. Intellectual property",
              p: "On full payment, you own the deliverables we create for your project. We retain the right to reuse general techniques, know-how and non-confidential components, and to showcase the work in our portfolio unless you ask us not to in writing.",
            },
            {
              h: "6. Warranties and liability",
              p: "We warrant that our work will be performed with reasonable skill and care. We are not liable for indirect or consequential losses, loss of profit, or issues caused by third-party services, hosting providers or changes made by others after handover. Our total liability is limited to the fees paid for the relevant work.",
            },
            {
              h: "7. Website content",
              p: "The content on this website is for general information and does not constitute professional advice. We aim for accuracy but make no guarantee that the site is complete, current or error-free. We may update or change the site at any time.",
            },
            {
              h: "8. Third-party links and tools",
              p: "Our site may link to third-party websites and tools (for example, our booking calendar). We are not responsible for their content, availability or privacy practices.",
            },
            {
              h: "9. Changes to these terms",
              p: "We may update these terms from time to time. The version on this page is the current one, and material changes will be dated clearly above.",
            },
            {
              h: "10. Contact",
              p: `Questions about these terms? Email us at ${CONTACT.email}.`,
            },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.02}>
              <div>
                <h2 className="font-heading text-xl font-bold text-[#0B1739]">{s.h}</h2>
                <p className="text-base text-slate-500 leading-relaxed mt-3">{s.p}</p>
              </div>
            </Reveal>
          ))}
          {/* TODO(owner): have a lawyer review; add governing law/jurisdiction for the registered entity. */}
        </div>
      </section>
    </div>
  );
}

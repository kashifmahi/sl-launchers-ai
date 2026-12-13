import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import OwnBrands from "../components/OwnBrands";
import { Button } from "../components/ui/button";
import { CONTACT } from "../data/content";

export default function About() {
  return (
    <div data-testid="about-page">
      <Seo path="/about" />

      <PageHero eyebrow="About" title="About SL Launchers" testid="about-hero">
        <p>One accountable team delivering websites, AI automation and blockchain products for clients worldwide.</p>
      </PageHero>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-10">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-[#0B1739]">Who we are</h2>
            <p className="text-base text-slate-500 leading-relaxed mt-4">
              SL Launchers is a software house serving clients worldwide. We bring development and digital growth together in one team — websites and custom applications, AI automation, blockchain platforms, and the marketing that makes them pay off. The people who plan your project are the same people who build and grow it.
            </p>
            {/* TODO(owner): replace with the real company story — founding year, how it started, mission. */}
          </Reveal>

          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-[#0B1739]">Company details</h2>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              <li>
                <strong className="text-[#0B1739]">Legal name:</strong>{" "}
                <span className="text-amber-600 font-medium">[TODO: registered company legal name]</span>
              </li>
              <li>
                <strong className="text-[#0B1739]">Location:</strong>{" "}
                <span className="text-amber-600 font-medium">[TODO: registered office city and country]</span>{" "}
                — we serve clients worldwide.
              </li>
              <li>
                <strong className="text-[#0B1739]">Founder:</strong>{" "}
                <span className="text-amber-600 font-medium">[TODO: founder name]</span>
              </li>
              <li>
                <strong className="text-[#0B1739]">Team:</strong>{" "}
                <span className="text-amber-600 font-medium">[TODO: team size and key roles]</span>
              </li>
              <li>
                <strong className="text-[#0B1739]">Contact:</strong>{" "}
                {CONTACT.email} · {CONTACT.phone}
              </li>
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-[#0B1739]">What we do</h2>
            <p className="text-base text-slate-500 leading-relaxed mt-4">
              Our services cover web design and software development, AI development and automation, blockchain development, search engine optimization, PPC and paid advertising, and social media marketing. Every engagement starts with understanding your business goals, then we build the shortest honest path to them.
            </p>
          </Reveal>

          <Reveal>
            <div className="rounded-xl bg-[#F3F7FF] border border-slate-200 p-8 text-center">
              <h3 className="font-heading text-xl font-bold text-[#0B1739]">Ready to work together?</h3>
              <p className="text-sm text-slate-500 mt-2">Tell us about your project and we'll respond within one business day.</p>
              <Button asChild className="mt-5 rounded-md bg-blue-600 hover:bg-blue-500 text-white min-h-11" data-testid="about-cta">
                <Link to="/contact">Discuss Your Project <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <OwnBrands compact />
    </div>
  );
}

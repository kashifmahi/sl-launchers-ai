import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <div data-testid="not-found-page" className="min-h-[70vh] flex items-center">
      {typeof window !== "undefined" && (
        <Helmet>
          <title>Page Not Found | SL Launchers</title>
          <meta name="robots" content="noindex" />
        </Helmet>
      )}
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-24 text-center">
        <span className="font-heading text-7xl sm:text-8xl font-black text-gradient-blue">404</span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1739] mt-6">
          This page doesn't exist
        </h1>
        <p className="text-base text-slate-500 mt-4">
          The link may be broken or the page may have moved. Let's get you back on track.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 text-sm font-semibold min-h-11"
            data-testid="not-found-home"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-md bg-white hover:bg-slate-50 border border-slate-300 text-[#0B1739] px-6 py-3 text-sm font-semibold min-h-11"
            data-testid="not-found-services"
          >
            Explore Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

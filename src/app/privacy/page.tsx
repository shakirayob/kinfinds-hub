import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import hubData from "@/data/hub.json";

export const metadata: Metadata = {
  title: `Privacy Policy & Affiliate Disclosure — ${hubData.brandName}`,
  description: "Privacy policy and Amazon Associates affiliate disclosure for KinFinds (kinfinds.com).",
  alternates: {
    canonical: "https://kinfinds.com/privacy",
  },
};

export default function PrivacyHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/85 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="font-extrabold text-lg tracking-tight text-stone-900">
            {hubData.brandName}
          </Link>
          <div className="flex items-center gap-4 text-sm font-semibold text-stone-600">
            <Link href="/" className="hover:text-stone-900">Hub</Link>
            <Link href="/about" className="hover:text-stone-900">About</Link>
            <Link href="/privacy" className="text-amber-700 font-bold">Privacy</Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-12 space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
            Transparency &amp; Policies
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Privacy Policy &amp; Affiliate Disclosure
          </h1>
          <p className="text-xs text-stone-500">Last Updated: December 2026</p>
        </div>

        <section className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 space-y-5 text-sm md:text-base text-stone-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-lg font-extrabold text-stone-900">Amazon Associates Affiliate Disclosure</h2>
            <p>
              {hubData.brandName} (kinfinds.com and its subdomains) participates in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by linking to Amazon.com (#ad).
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-extrabold text-stone-900">Digital Products</h2>
            <p>
              Digital playbooks and checklists sold through shop.kinfinds.com are securely processed and delivered via Gumroad.
            </p>
          </div>
        </section>

        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-stone-600 hover:text-stone-900">
          <ArrowLeft className="w-4 h-4" />
          Back to {hubData.brandName}
        </Link>
      </main>
    </div>
  );
}

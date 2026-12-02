import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";
import hubData from "@/data/hub.json";

export const metadata: Metadata = {
  title: `About — ${hubData.brandName}`,
  description: "Learn how KinFinds curates niche Amazon product directories, practical home guides, and digital playbooks.",
  alternates: {
    canonical: "https://kinfinds.com/about",
  },
};

export default function AboutHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/85 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="font-extrabold text-lg tracking-tight text-stone-900">
            {hubData.brandName}
          </Link>
          <div className="flex items-center gap-4 text-sm font-semibold text-stone-600">
            <Link href="/" className="hover:text-stone-900">Hub</Link>
            <Link href="/about" className="text-amber-700 font-bold">About</Link>
            <Link href="/privacy" className="hover:text-stone-900">Privacy</Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-12 space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5" />
            About {hubData.brandName}
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Practical Niche Directories Built for Everyday Homes
          </h1>
          <p className="text-stone-600 text-base leading-relaxed">
            {hubData.brandName} is an independent product research and editorial guide network. Each subdomain focuses deeply on a single household niche so readers can compare top-rated essentials without noisy ads or inflated claims.
          </p>
        </div>

        <section className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 space-y-4">
          <h2 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            Editorial Standards
          </h2>
          <ul className="space-y-3 text-sm md:text-base text-stone-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Dedicated Niche Subdomains:</strong> Dedicated directories for cat care (cats.kinfinds.com) and kitchen organization (kitchen.kinfinds.com).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Transparent Affiliate Support:</strong> As an Amazon Associate, we earn from qualifying purchases (#ad) at zero extra cost to readers.</span>
            </li>
          </ul>
        </section>

        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-stone-600 hover:text-stone-900">
          <ArrowLeft className="w-4 h-4" />
          Back to {hubData.brandName}
        </Link>
      </main>
    </div>
  );
}

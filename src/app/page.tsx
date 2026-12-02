import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import hubData from "@/data/hub.json";

export const metadata: Metadata = {
  title: `${hubData.brandName} — Curated Home, Pet & Kitchen Finds`,
  description: hubData.tagline,
  alternates: {
    canonical: "https://kinfinds.com/",
  },
};

export default function HubHomePage() {
  const totalProducts = hubData.directories.reduce((acc, d) => acc + d.productCount, 0);
  const totalGuides = hubData.directories.reduce((acc, d) => acc + d.guideCount, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/85 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="font-extrabold text-xl tracking-tight text-stone-900 flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-stone-950 text-amber-400 inline-flex items-center justify-center text-sm font-black">
              K
            </span>
            {hubData.brandName}
          </Link>
          <div className="flex items-center gap-5 text-sm font-semibold text-stone-600">
            <a href="#directories" className="hover:text-amber-700 transition">
              Directories
            </a>
            <a
              href={hubData.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-700 transition inline-flex items-center gap-1"
            >
              Playbooks
            </a>
            <Link href="/about" className="hover:text-stone-900 transition hidden sm:inline">
              About
            </Link>
            <span className="text-xs font-medium text-stone-500 hidden md:inline-flex items-center gap-1.5 pl-3 border-l border-stone-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Independent Curation
            </span>
          </div>
        </div>
      </nav>

      <header className="bg-stone-950 text-stone-50 border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-5 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-300 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Editorial Product Directories &amp; Guides
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08]">
              Practical Everyday Finds, Researched &amp; Organized by Niche
            </h1>
            <p className="text-stone-300 text-base md:text-lg max-w-2xl leading-relaxed">
              {hubData.tagline}. Explore our niche-specific Amazon product directories, step-by-step home guides, and quick-read digital playbooks.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#directories"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm px-5 py-3 rounded-xl transition"
              >
                Explore Directories <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={hubData.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-100 font-semibold text-sm px-5 py-3 rounded-xl transition"
              >
                <BookMarked className="w-4 h-4 text-amber-400" />
                Digital Playbooks
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-1">
              <p className="text-3xl font-extrabold text-amber-400">{hubData.directories.length}</p>
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Active Niches</p>
            </div>
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-1">
              <p className="text-3xl font-extrabold text-white">{totalProducts}+</p>
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Curated Picks</p>
            </div>
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-1 col-span-2">
              <p className="text-2xl font-extrabold text-emerald-400">{totalGuides} Practical Guides</p>
              <p className="text-xs text-stone-400">Problem-first tutorials, comparison listicles &amp; daily checklists</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-12 space-y-16">
        <section id="directories" className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 tracking-tight flex items-center gap-2.5">
              <Layers className="w-6 h-6 text-amber-600" />
              Our Curated Niche Directories
            </h2>
            <p className="text-sm text-stone-600">
              Each KinFinds directory focuses deeply on one everyday problem space—with zero clutter or static price guesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hubData.directories.map((dir) => (
              <div
                key={dir.slug}
                className="bg-white border border-stone-200/90 rounded-3xl p-7 flex flex-col justify-between space-y-6 hover:border-amber-400 hover:shadow-md transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
                      {dir.category}
                    </span>
                    <span className="text-xs font-semibold text-stone-500">
                      {dir.productCount} Picks · {dir.guideCount} Guides
                    </span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-stone-900">{dir.brandName}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{dir.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {dir.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700 bg-stone-100 px-2.5 py-1 rounded-lg"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-100">
                  <a
                    href={dir.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition"
                  >
                    Visit Directory <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={dir.pinterestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-rose-700 hover:text-rose-800"
                  >
                    Pinterest ({dir.pinterestHandle})
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-amber-50 via-white to-stone-50 border border-amber-200/80 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              KinFinds Digital Store · shop.kinfinds.com
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 tracking-tight">
              5-Chapter Quick-Read Playbooks &amp; Checklists
            </h2>
            <p className="text-sm md:text-base text-stone-600 leading-relaxed">
              Want a printable, step-by-step system without endless scrolling? Grab our concise 5-chapter digital playbooks on Gumroad—designed for busy households.
            </p>
          </div>
          <a
            href={hubData.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-700 text-white font-bold text-sm px-6 py-3.5 rounded-2xl transition shadow-sm"
          >
            Browse Playbooks <ExternalLink className="w-4 h-4" />
          </a>
        </section>

        <section className="bg-white border border-stone-200 rounded-3xl p-8 md:p-12 space-y-6">
          <h2 className="text-2xl font-extrabold text-stone-900">Why Readers Trust KinFinds</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-stone-600 leading-relaxed">
            <div className="space-y-2">
              <h3 className="font-bold text-stone-900 text-base">1. Problem-First Curation</h3>
              <p>We start with everyday home headaches—like litter odors, cramped pantries, and cluttered cabinets—before selecting products.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-stone-900 text-base">2. Live Amazon Transparency</h3>
              <p>We never display stale static prices. Every button links directly to Amazon so you always see real-time pricing and Prime delivery.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-stone-900 text-base">3. Visual &amp; Editorial Guides</h3>
              <p>Every niche combines hands-on buying checklists, comparison roundups, and visual ideas shared daily on Pinterest.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-10 px-5 text-center text-xs text-stone-500 space-y-3">
        <p className="font-bold text-stone-800">{hubData.brandName} · kinfinds.com</p>
        <div className="flex flex-wrap items-center justify-center gap-5 font-semibold text-stone-700">
          <Link href="/" className="hover:text-stone-900">Hub</Link>
          <a href="https://cats.kinfinds.com" target="_blank" rel="noopener noreferrer" className="hover:text-stone-900">Cat Care</a>
          <a href="https://kitchen.kinfinds.com" target="_blank" rel="noopener noreferrer" className="hover:text-stone-900">Kitchen</a>
          <a href={hubData.shopUrl} target="_blank" rel="noopener noreferrer" className="hover:text-stone-900">Playbooks</a>
          <Link href="/about" className="hover:text-stone-900">About</Link>
          <Link href="/privacy" className="hover:text-stone-900">Privacy &amp; Disclosure</Link>
        </div>
        <p className="max-w-xl mx-auto">
          Disclosure: As an Amazon Associate, {hubData.brandName} earns from qualifying purchases made through links on our directories (#ad).
        </p>
      </footer>
    </div>
  );
}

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

  // Build 4 hero mosaic tiles dynamically across all niches so new niches always appear
  const heroTiles: Array<{ src: string; alt: string }> = [];
  const maxRound = Math.max(...hubData.directories.map((d) => d.previewImages.length), 1);
  for (let round = 0; round < maxRound && heroTiles.length < 4; round++) {
    for (const dir of hubData.directories) {
      if (heroTiles.length >= 4) break;
      const img = dir.previewImages[round];
      if (img) {
        heroTiles.push({ src: img, alt: `${dir.brandName} — ${dir.category}` });
      }
    }
  }

  const playbooks = hubData.directories
    .filter((d): d is typeof d & { ebook: NonNullable<typeof d.ebook> } => Boolean(d.ebook?.gumroadUrl))
    .map((d) => ({
      slug: d.slug,
      brandName: d.brandName,
      category: d.category,
      ...d.ebook,
    }));

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/85 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="font-extrabold text-xl tracking-tight text-stone-900 flex items-center gap-2.5">
            <img
              src="/images/kinfinds-logo.png"
              alt={`${hubData.brandName} logo`}
              className="w-8 h-8 rounded-xl object-cover border border-stone-200"
            />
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
              {hubData.shopName}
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
        <div className="max-w-6xl mx-auto px-5 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-300 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Editorial Product Directories &amp; Guides
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08]">
              Practical Everyday Finds, Researched &amp; Organized by Niche
            </h1>
            <p className="text-stone-300 text-base md:text-lg max-w-2xl leading-relaxed">
              {hubData.tagline}. Explore {totalProducts}+ curated Amazon essentials and {totalGuides} practical step-by-step home guides.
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
                {hubData.shopName}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {heroTiles.map((tile, idx) => (
              <div
                key={tile.src}
                className="aspect-square rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 relative"
              >
                <img src={tile.src} alt={tile.alt} className="w-full h-full object-cover" />
                {idx === heroTiles.length - 1 && (
                  <div className="absolute inset-x-2 bottom-2 bg-stone-950/85 backdrop-blur-xs border border-stone-700 rounded-xl px-3 py-1.5 text-center">
                    <p className="text-[11px] font-extrabold text-amber-400">
                      {totalProducts}+ Picks · {totalGuides} Guides
                    </p>
                  </div>
                )}
              </div>
            ))}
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
              Each KinFinds directory focuses deeply on one everyday problem space—with real lifestyle visuals and zero clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {hubData.directories.map((dir) => (
              <div
                key={dir.slug}
                className="bg-white border border-stone-200/90 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-amber-400 hover:shadow-lg transition group"
              >
                <div>
                  <a href={dir.url} target="_blank" rel="noopener noreferrer" className="block aspect-[16/9] bg-stone-100 overflow-hidden relative">
                    <img
                      src={dir.coverImage}
                      alt={dir.brandName}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                    />
                    <span className="absolute top-3 left-3 text-[11px] font-extrabold uppercase tracking-wider text-stone-900 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full shadow-xs">
                      {dir.category}
                    </span>
                    <span className="absolute top-3 right-3 text-[11px] font-bold text-white bg-stone-950/80 backdrop-blur-xs px-3 py-1 rounded-full">
                      {dir.productCount} Picks · {dir.guideCount} Guides
                    </span>
                  </a>

                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-3 gap-2.5">
                      {dir.previewImages.map((imgSrc, i) => (
                        <div key={i} className="aspect-square rounded-xl overflow-hidden bg-stone-100 border border-stone-200/70">
                          <img src={imgSrc} alt={`${dir.brandName} pick ${i + 1}`} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-stone-900">{dir.brandName}</h3>
                      <p className="text-sm text-stone-600 leading-relaxed">{dir.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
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
                </div>

                <div className="px-6 py-4 bg-stone-50/70 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={dir.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition"
                  >
                    Visit Directory <ExternalLink className="w-4 h-4" />
                  </a>
                  {dir.pinterestUrl && (
                    <a
                      href={dir.pinterestUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-rose-700 hover:text-rose-800"
                    >
                      Pinterest ({dir.pinterestHandle})
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-stone-200/90 rounded-3xl overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-stone-100 overflow-hidden">
              <img
                src="/images/gumroad-banner.jpg"
                alt="KinFinds Press Digital Playbooks"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-7 md:p-10 flex flex-col justify-center space-y-4 bg-gradient-to-br from-amber-50/60 via-white to-stone-50">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider self-start">
                <BookOpen className="w-3.5 h-3.5" />
                {hubData.shopName} · shop.kinfinds.com
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 tracking-tight">
                5-Chapter Quick-Read Playbooks &amp; Checklists
              </h2>
              <p className="text-sm md:text-base text-stone-600 leading-relaxed">
                Want a printable, step-by-step system without endless scrolling? Grab our concise 5-chapter digital playbooks on {hubData.shopName}—designed for busy households.
              </p>
              <div className="pt-1">
                <a
                  href={hubData.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-700 text-white font-bold text-sm px-6 py-3.5 rounded-2xl transition shadow-sm"
                >
                  Visit {hubData.shopName} <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {playbooks.length > 0 && (
            <div className="border-t border-stone-200/80 bg-stone-50/60 p-6 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Latest Digital Playbook Covers ({playbooks.length})
                </p>
                <a
                  href={hubData.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-amber-700 hover:text-amber-800"
                >
                  Browse All on Gumroad →
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {playbooks.map((book) => (
                  <a
                    key={book.slug}
                    href={book.gumroadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-white border border-stone-200/90 hover:border-amber-400 rounded-2xl p-3.5 transition shadow-2xs hover:shadow-md group"
                  >
                    <img
                      src={book.coverImage}
                      alt={`${book.title} cover`}
                      className="w-20 aspect-[2/3] rounded-xl object-cover border border-stone-200 shrink-0 group-hover:scale-[1.03] transition"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                        {book.brandName}
                      </span>
                      <h3 className="text-sm font-extrabold text-stone-900 leading-snug line-clamp-2 group-hover:text-amber-800 transition">
                        {book.title}
                      </h3>
                      <p className="text-xs font-semibold text-stone-500">
                        PDF + EPUB {book.priceLabel ? `· ${book.priceLabel}` : ""}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-900 group-hover:text-amber-700 pt-0.5">
                        Get Playbook <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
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
          {hubData.directories.map((dir) => (
            <a
              key={dir.slug}
              href={dir.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-900"
            >
              {dir.brandName}
            </a>
          ))}
          <a href={hubData.shopUrl} target="_blank" rel="noopener noreferrer" className="hover:text-stone-900">{hubData.shopName}</a>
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

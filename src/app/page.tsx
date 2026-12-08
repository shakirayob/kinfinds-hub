import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Sparkles,
} from "lucide-react";
import hubData from "@/data/hub.json";
import network from "@/data/network.json";
import { HubFooter, HubHeader, PinterestLogo } from "@/components/HubChrome";

export const metadata: Metadata = {
  title: `${hubData.brandName} — Calm Your Home, One Corner at a Time`,
  description:
    "Skip 4,000 mixed reviews. Explore tested Amazon picks, practical room guides, and 5-chapter pocket playbooks for cats, kitchens, and desks.",
  alternates: {
    canonical: "https://kinfinds.com/",
  },
};

export default function HubHomePage() {
  const totalProducts = hubData.directories.reduce((acc, d) => acc + d.productCount, 0);
  const totalGuides = hubData.directories.reduce((acc, d) => acc + d.guideCount, 0);

  const nicheMetaBySlug = new Map(network.niches.map((n) => [n.slug, n]));

  const playbooks = hubData.directories
    .filter((d): d is typeof d & { ebook: NonNullable<typeof d.ebook> } => Boolean(d.ebook?.gumroadUrl))
    .map((d) => {
      const meta = nicheMetaBySlug.get(d.slug);
      return {
        slug: d.slug,
        brandName: d.brandName,
        shortName: meta?.shortName || d.brandName.split(" ")[0],
        emoji: meta?.emoji || "✦",
        theme: meta?.theme,
        ...d.ebook,
      };
    });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1F1A17]">
      <HubHeader activePath="/" />

      {/* Warm Editorial Magazine Hero (Mobile-First) */}
      <section className="relative overflow-hidden border-b border-[#E8DFD3] bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#F4EDE2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FADCD0]/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -left-24 w-72 h-72 rounded-full bg-[#D9EDE2]/45 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E5D8C7] text-[#9A4422] text-xs font-bold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
              <span>{totalProducts} Hand-Picked Upgrades · {totalGuides} Room Guides</span>
            </div>

            <h1 className="font-editorial font-bold text-[2.15rem] sm:text-5xl lg:text-[3.35rem] tracking-tight leading-[1.07] text-[#1F1A17]">
              Calm your home,{" "}
              <span className="italic text-[#C85A32]">one annoying corner</span> at a time.
            </h1>

            <p className="text-stone-600 text-[15px] sm:text-lg max-w-xl leading-relaxed">
              Tired of digging through 4,000 mixed reviews? Each KinFinds space tackles{" "}
              <strong className="font-bold text-stone-900">one everyday frustration</strong>—with clean product comparisons, zero-fluff guides, and printable 5-chapter playbooks.
            </p>

            {/* Catchy Mobile-First "Pick What Bugs You" Selector */}
            <div className="pt-1 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                Tap the corner that bugs you most:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {network.niches.map((n) => {
                  const liveCount =
                    hubData.directories.find((d) => d.slug === n.slug)?.productCount ??
                    n.productCount;
                  return (
                  <a
                    key={n.slug}
                    href={n.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderColor: n.theme.softBorder,
                    }}
                    className="group flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl border-2 hover:shadow-md hover:-translate-y-0.5 transition"
                  >
                    <span
                      style={{ backgroundColor: n.theme.softBg }}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-base shrink-0"
                    >
                      {n.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-stone-900 leading-tight truncate">
                        {n.shortName}
                      </p>
                      <p
                        style={{ color: n.theme.accent }}
                        className="text-[10px] font-bold mt-0.5 inline-flex items-center gap-0.5 truncate"
                      >
                        {liveCount} picks <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition" />
                      </p>
                    </div>
                  </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Editorial Collage (Top 3 Niche Polaroid Cards - Desktop Only) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="grid grid-cols-3 lg:grid-cols-2 gap-2.5 sm:gap-3.5">
              {hubData.directories.slice(0, 3).map((dir, i) => {
                const meta = nicheMetaBySlug.get(dir.slug);
                const heroCovers: Record<string, string> = {
                  "pet-cat-care": "/images/hero-cats.jpg",
                  "kitchen-organization": "/images/hero-kitchen.jpg",
                  "desk-organization": "/images/hero-desk.jpg",
                };
                const heroSrc = heroCovers[dir.slug] || dir.coverImage;
                return (
                  <a
                    key={dir.slug}
                    href={dir.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white p-1.5 sm:p-2 border border-[#E5D8C7] shadow-sm hover:shadow-lg transition ${
                      i === 0 ? "lg:col-span-2 aspect-[4/5] lg:aspect-[16/9]" : "aspect-[4/5] lg:aspect-square"
                    }`}
                  >
                    <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden">
                      <img
                        src={heroSrc}
                        alt={dir.brandName}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2 text-white">
                        <span className="text-[10px] sm:text-xs font-extrabold leading-tight block truncate">
                          {meta?.emoji} {meta?.shortName || dir.brandName}
                        </span>
                        <span className="hidden sm:block text-[11px] text-white/85 font-medium truncate">
                          {dir.productCount} curated picks
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14 sm:space-y-18">
        {/* Niche Spaces Section */}
        <section id="directories" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A32]">
                {hubData.directories.length} Dedicated Niche Directories
              </span>
              <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#1F1A17] mt-1">
                Explore by Room &amp; Routine
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-md">
              Every space has its own focused catalog, hands-on setup guides, and daily Pinterest inspiration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {hubData.directories.map((dir) => {
              const meta = nicheMetaBySlug.get(dir.slug);
              const accent = meta?.theme.accent || "#C85A32";
              const softBg = meta?.theme.softBg || "#FFF1EC";
              const softBorder = meta?.theme.softBorder || "#F5D0C5";
              const softText = meta?.theme.softText || "#8F2D19";

              return (
                <article
                  key={dir.slug}
                  style={{ borderColor: softBorder }}
                  className="bg-white border-2 rounded-3xl overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-xl transition duration-300 group"
                >
                  <div>
                    <a
                      href={dir.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block aspect-[16/10] bg-stone-100 overflow-hidden relative"
                    >
                      <img
                        src={dir.coverImage}
                        alt={`${dir.brandName} — ${dir.category} curated room banner`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                      />
                      <span className="absolute bottom-3 right-3 text-[11px] font-extrabold text-white bg-stone-950/80 backdrop-blur-xs px-3 py-1 rounded-full">
                        {dir.productCount} Picks · {dir.guideCount} Guides
                      </span>
                    </a>

                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="space-y-2">
                        <span
                          style={{ backgroundColor: softBg, color: softText }}
                          className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full"
                        >
                          <span>{meta?.emoji}</span>
                          <span>{dir.category}</span>
                        </span>

                        <h3 className="font-editorial font-bold text-2xl text-[#1F1A17] leading-snug">
                          <a href={dir.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            {dir.brandName}
                          </a>
                        </h3>

                        <p className="text-sm text-stone-600 leading-relaxed">
                          {dir.description}
                        </p>
                      </div>

                      {/* Clean 3-thumbnail strip on sm+ so mobile stays breezy & compact */}
                      <div className="hidden sm:grid grid-cols-3 gap-2">
                        {dir.previewImages.map((imgSrc, i) => (
                          <div
                            key={i}
                            className="aspect-square rounded-xl overflow-hidden bg-white p-1.5 border border-stone-200/70"
                          >
                            <img
                              src={imgSrc}
                              alt={`${dir.brandName} ${dir.category} curated pick ${i + 1}`}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {dir.highlights.map((h) => (
                          <span
                            key={h}
                            style={{ backgroundColor: softBg, color: softText }}
                            className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                          >
                            <Check className="w-3 h-3 shrink-0" />
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-4 bg-[#FAF8F5] border-t border-stone-100 flex items-center justify-between gap-2">
                    <a
                      href={dir.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ backgroundColor: accent }}
                      className="inline-flex items-center gap-1.5 text-white text-xs sm:text-sm font-extrabold px-4 py-2.5 rounded-xl hover:opacity-90 transition shadow-2xs"
                    >
                      Explore {meta?.shortName || "Picks"} <ArrowUpRight className="w-4 h-4" />
                    </a>

                    {dir.pinterestUrl && (
                      <a
                        href={dir.pinterestUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow ${dir.brandName} on Pinterest`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-stone-200 hover:border-[#E60023] text-xs font-bold text-stone-700 hover:text-[#E60023] transition"
                      >
                        <PinterestLogo className="w-3.5 h-3.5 text-[#E60023]" />
                        <span>{dir.pinterestHandle || "Pin"}</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Pocket Playbooks Showcase (Warm Magazine Spread) */}
        {playbooks.length > 0 && (
          <section className="rounded-3xl border-2 border-[#E6D5C1] bg-gradient-to-br from-[#FFF9F2] via-white to-[#F7EFE4] p-5 sm:p-8 md:p-10 space-y-6 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE6D8] text-[#9A3B18] text-xs font-extrabold uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" />
                  {hubData.shopName} · Free 10-Page Flipbook Inside
                </span>
                <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#1F1A17]">
                  15-Minute Pocket Playbooks (Read 10 Pages Free)
                </h2>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  Skip 300-page books you&apos;ll never finish. Flip through the first 10 illustrated pages free right on your phone, then grab the full PDF + EPUB if you love it.
                </p>
              </div>
              <a
                href={hubData.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F1A17] hover:bg-[#C85A32] text-white text-xs sm:text-sm font-extrabold transition shrink-0"
              >
                Open Playbook Bookstore <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {playbooks.map((book) => (
                <a
                  key={book.slug}
                  href={book.gumroadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 bg-white border border-[#E8DFD3] hover:border-[#C85A32] rounded-2xl p-3.5 sm:p-4 transition shadow-2xs hover:shadow-md"
                >
                  <img
                    src={book.coverImage}
                    alt={`${book.title} cover`}
                    loading="lazy"
                    className="w-20 sm:w-22 aspect-[2/3] rounded-xl object-cover border border-stone-200 shadow-md shrink-0 group-hover:-rotate-1 group-hover:scale-105 transition duration-300"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <span
                      style={{
                        backgroundColor: book.theme?.softBg || "#FFF1EC",
                        color: book.theme?.softText || "#8F2D19",
                      }}
                      className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    >
                      {book.emoji} {book.shortName}
                    </span>
                    <h3 className="font-editorial font-bold text-base text-[#1F1A17] leading-snug line-clamp-2 group-hover:text-[#C85A32] transition">
                      {book.title}
                    </h3>
                    <p className="text-xs font-semibold text-stone-500">
                      5 Chapters · {book.priceLabel || "$4.99"}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C85A32]">
                      Flip 10 Pages Free <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Friendly Non-Corporate "How We Pick" */}
        <section className="bg-white border border-[#E8DFD3] rounded-3xl p-6 sm:p-9 space-y-6">
          <div className="max-w-xl">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2F6B4F]">
              Zero Sponsored Hype
            </span>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#1F1A17] mt-1">
              How We Pick What Earns a Spot
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm text-stone-600 leading-relaxed">
            <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#EFE6DA] space-y-1.5">
              <p className="text-lg">🧹</p>
              <h3 className="font-bold text-[#1F1A17] text-base">Start with the Mess</h3>
              <p>
                We don&apos;t list random gadgets. Every pick solves a real daily annoyance—ammonia litter smells, deep cabinet black holes, or dangling desk bricks.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#EFE6DA] space-y-1.5">
              <p className="text-lg">🔍</p>
              <h3 className="font-bold text-[#1F1A17] text-base">Clean Product View + Real Rooms</h3>
              <p>
                Browse crisp white-background product cards so you see exact shapes and sizes—plus room setup ideas so you know how it fits at home.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#EFE6DA] space-y-1.5">
              <p className="text-lg">🏷️</p>
              <h3 className="font-bold text-[#1F1A17] text-base">Live Amazon Checkout</h3>
              <p>
                No stale prices or fake countdowns. Every button takes you straight to Amazon to check live Prime stock, coupons, and verified buyer photos.
              </p>
            </div>
          </div>
        </section>
      </main>

      <HubFooter />
    </div>
  );
}

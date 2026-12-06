import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, HeartHandshake } from "lucide-react";
import hubData from "@/data/hub.json";
import network from "@/data/network.json";
import { HubFooter, HubHeader } from "@/components/HubChrome";

export const metadata: Metadata = {
  title: `About — ${hubData.brandName}`,
  description:
    "Meet KinFinds—an independent network of calm, practical product directories, room setup guides, and 5-chapter home playbooks.",
  alternates: {
    canonical: "https://kinfinds.com/about",
  },
};

export default function AboutHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1F1A17]">
      <HubHeader activePath="/about" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-10 sm:py-14 space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCE6D8] text-[#9A3B18] text-xs font-extrabold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5" />
            About {hubData.brandName}
          </div>
          <h1 className="font-editorial font-bold text-3xl sm:text-4xl tracking-tight text-[#1F1A17]">
            Built for Calmer Rooms &amp; Smarter Everyday Buys
          </h1>
          <p className="text-stone-600 text-base leading-relaxed">
            {hubData.brandName} is an independent home curation network. Instead of cramming thousands of random items onto one noisy site, we give every room and routine its own calm, focused space—so you can compare what actually works in minutes.
          </p>
        </div>

        <section className="bg-white border border-[#E8DFD3] rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-editorial font-bold text-xl text-[#1F1A17]">
            Explore All {network.niches.length} KinFinds Spaces
          </h2>
          <div className="grid gap-3">
            {network.niches.map((n) => (
              <a
                key={n.slug}
                href={n.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: n.theme.softBg, borderColor: n.theme.softBorder }}
                className="flex items-center justify-between gap-4 p-4 rounded-2xl border hover:shadow-sm transition"
              >
                <div>
                  <p className="font-bold text-stone-900 text-sm sm:text-base">
                    {n.emoji} {n.brandName}
                  </p>
                  <p className="text-xs text-stone-600 mt-0.5">
                    {n.category} · {n.productCount} curated picks &amp; {n.guideCount} guides
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: n.theme.accent }} />
              </a>
            ))}
          </div>
        </section>

        <section className="bg-white border border-[#E8DFD3] rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-editorial font-bold text-xl text-[#1F1A17]">
            How We Keep Guides Free
          </h2>
          <ul className="space-y-3 text-sm sm:text-base text-stone-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#2F6B4F] shrink-0 mt-0.5" />
              <span>
                <strong>Problem-First Selection:</strong> We look for durable materials—stainless steel, Tritan, bamboo, anodized aluminum, and wool felt—that hold up to daily life.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#2F6B4F] shrink-0 mt-0.5" />
              <span>
                <strong>Transparent Reader Support:</strong> As an Amazon Associate, we earn from qualifying purchases (#ad) at zero extra cost to you.
              </span>
            </li>
          </ul>
        </section>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-stone-700 hover:text-[#C85A32]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {hubData.brandName}
        </Link>
      </main>

      <HubFooter />
    </div>
  );
}

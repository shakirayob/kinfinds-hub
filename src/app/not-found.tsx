import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import network from "@/data/network.json";
import { HubFooter, HubHeader } from "@/components/HubChrome";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1F1A17]">
      <HubHeader />
      <main className="flex-1 max-w-2xl w-full mx-auto px-5 py-16 text-center space-y-6">
        <span className="inline-block px-3 py-1 rounded-full bg-[#FCE6D8] text-[#9A3B18] text-xs font-extrabold uppercase tracking-wider">
          Page Not Found
        </span>
        <h1 className="font-editorial font-bold text-3xl sm:text-4xl text-[#1F1A17]">
          Let&apos;s get you to the right room.
        </h1>
        <p className="text-stone-600 text-sm sm:text-base">
          That link moved or doesn&apos;t exist—jump straight into any of our curated spaces below:
        </p>

        <div className="grid sm:grid-cols-3 gap-3 text-left pt-2">
          {network.niches.map((n) => (
            <a
              key={n.slug}
              href={n.url}
              style={{ backgroundColor: n.theme.softBg, borderColor: n.theme.softBorder }}
              className="p-4 rounded-2xl border flex items-center justify-between gap-2"
            >
              <div>
                <p className="font-bold text-sm text-stone-900">
                  {n.emoji} {n.shortName}
                </p>
                <p className="text-xs text-stone-600">{n.productCount} picks</p>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: n.theme.accent }} />
            </a>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#C85A32] text-white text-sm font-bold"
          >
            Back to KinFinds Home
          </Link>
        </div>
      </main>
      <HubFooter />
    </div>
  );
}

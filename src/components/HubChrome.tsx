"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookMarked, Menu, X } from "lucide-react";
import network from "@/data/network.json";

export function PinterestLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </svg>
  );
}

export function HubHeader({ activePath = "/" }: { activePath?: "/" | "/about" | "/privacy" }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#E8DFD3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-2.5 shrink-0 group">
          <img
            src="/images/kinfinds-logo.png"
            alt={`${network.hubName} logo`}
            className="w-8 h-8 rounded-xl object-cover border border-[#E2D6C5] shadow-2xs group-hover:scale-105 transition"
          />
          <div className="flex flex-col">
            <span className="font-editorial font-bold text-lg leading-none tracking-tight text-[#1F1A17]">
              {network.hubName}
            </span>
            <span className="text-[10px] font-semibold tracking-wider uppercase text-[#9A6B56]">
              Home Curation
            </span>
          </div>
        </Link>

        {/* Desktop Niche Switcher + Links */}
        <nav className="hidden md:flex items-center gap-2">
          {network.niches.slice(0, 3).map((n) => (
            <a
              key={n.slug}
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: n.theme.softBg, color: n.theme.softText, borderColor: n.theme.softBorder }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold hover:opacity-85 transition"
            >
              <span>{n.emoji}</span>
              <span>{n.shortName}</span>
              <ArrowUpRight className="w-3 h-3 opacity-70" />
            </a>
          ))}
          {network.niches.length > 3 && (
            <a
              href="#directories"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#E2D6C5] text-xs font-bold text-stone-700 hover:border-[#C85A32] hover:text-[#C85A32] transition"
            >
              All {network.niches.length} Spaces ↓
            </a>
          )}

          <span className="h-4 w-px bg-[#E2D6C5] mx-1.5" />

          <a
            href={network.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C85A32] hover:bg-[#AD4924] text-white text-xs font-bold transition shadow-2xs"
          >
            <BookMarked className="w-3.5 h-3.5" />
            Playbooks
          </a>

          <Link
            href="/about"
            className={`px-2.5 py-1.5 text-xs font-bold transition ${
              activePath === "/about" ? "text-[#C85A32]" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            About
          </Link>
        </nav>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={network.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C85A32] text-white text-xs font-bold shadow-2xs whitespace-nowrap"
          >
            <BookMarked className="w-3.5 h-3.5" />
            Playbooks
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="w-9 h-9 rounded-xl bg-white border border-[#E2D6C5] flex items-center justify-center text-stone-800 cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {open && (
        <div className="md:hidden border-t border-[#E8DFD3] bg-[#FAF6F0] px-4 py-4 space-y-4 shadow-xl max-h-[78vh] overflow-y-auto">
          <div className="space-y-2">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 px-1">
              Jump to a Niche Space ({network.niches.length})
            </p>
            <div className="grid grid-cols-2 gap-2">
              {network.niches.map((n) => (
                <a
                  key={n.slug}
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  style={{ backgroundColor: n.theme.softBg, borderColor: n.theme.softBorder }}
                  className="flex items-center justify-between p-2.5 rounded-xl border"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base shrink-0">{n.emoji}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-stone-900 truncate">{n.shortName}</p>
                      <p className="text-[10px] font-medium text-stone-600 truncate">
                        {n.productCount} picks
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" style={{ color: n.theme.accent }} />
                </a>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#E8DFD3] flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-stone-700 px-1">
            <div className="flex items-center gap-4">
              <Link href="/" onClick={() => setOpen(false)} className="hover:text-[#C85A32]">
                Home
              </Link>
              <Link href="/about" onClick={() => setOpen(false)} className="hover:text-[#C85A32]">
                About
              </Link>
              <Link href="/privacy" onClick={() => setOpen(false)} className="hover:text-[#C85A32]">
                Privacy &amp; Disclosure
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function HubFooter() {
  return (
    <footer className="bg-[#F3ECE2] border-t border-[#E4D9C8] mt-16">
      <div className="max-w-6xl mx-auto px-5 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/images/kinfinds-logo.png"
                alt={`${network.hubName} logo`}
                className="w-8 h-8 rounded-xl object-cover border border-[#D8CBB8]"
              />
              <span className="font-editorial font-bold text-xl text-[#1F1A17]">
                {network.hubName}
              </span>
            </Link>
            <p className="text-sm text-stone-600 leading-relaxed max-w-sm">
              Calm, practical home product directories, zero-fluff room guides, and 5-chapter pocket playbooks—curated one corner at a time.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
              Our Niche Spaces
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs font-bold">
              {network.niches.map((n) => (
                <li key={n.slug}>
                  <a
                    href={n.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-stone-800 hover:text-[#C85A32] transition"
                  >
                    <span>{n.emoji}</span>
                    <span className="truncate">{n.shortName}</span>
                    <span className="text-[11px] font-medium text-stone-500">
                      ({n.productCount})
                    </span>
                  </a>
                </li>
              ))}
              <li className="sm:col-span-2 pt-1">
                <a
                  href={network.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#C85A32] hover:underline"
                >
                  <span>📖</span>
                  <span>{network.shopName} (5-Ch. Playbooks)</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
              Daily Visual Ideas
            </p>
            <div className="flex flex-wrap gap-2">
              {network.niches
                .filter((n) => n.pinterestUrl)
                .map((n) => (
                  <a
                    key={n.slug}
                    href={n.pinterestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2D6C5] hover:border-[#E60023] text-xs font-bold text-stone-800 transition shadow-2xs"
                  >
                    <PinterestLogo className="w-3.5 h-3.5 text-[#E60023]" />
                    <span>{n.shortName}</span>
                  </a>
                ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-stone-600">
              <Link href="/about" className="hover:text-stone-900">
                About
              </Link>
              <Link href="/privacy" className="hover:text-stone-900">
                Privacy &amp; Disclosure
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E4D9C8] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {network.hubName} · kinfinds.com</p>
          <p className="max-w-md sm:text-right">
            Amazon Associate Disclosure: {network.hubName} earns from qualifying purchases through links on our directories (#ad).
          </p>
        </div>
      </div>
    </footer>
  );
}

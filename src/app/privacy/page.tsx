import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import hubData from "@/data/hub.json";
import { HubFooter, HubHeader } from "@/components/HubChrome";

export const metadata: Metadata = {
  title: `Privacy Policy & Affiliate Disclosure — ${hubData.brandName}`,
  description: "Privacy policy and Amazon Associates affiliate disclosure for KinFinds (kinfinds.com).",
  alternates: {
    canonical: "https://kinfinds.com/privacy",
  },
};

export default function PrivacyHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1F1A17]">
      <HubHeader activePath="/privacy" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-10 sm:py-14 space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2F6B4F]">
            <ShieldCheck className="w-4 h-4" />
            Transparency &amp; Policies
          </div>
          <h1 className="font-editorial font-bold text-3xl sm:text-4xl tracking-tight text-[#1F1A17]">
            Privacy Policy &amp; Affiliate Disclosure
          </h1>
          <p className="text-xs text-stone-500">Last Updated: December 2026</p>
        </div>

        <section className="bg-white border border-[#E8DFD3] rounded-3xl p-6 sm:p-8 space-y-5 text-sm sm:text-base text-stone-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-editorial font-bold text-lg text-[#1F1A17]">
              Amazon Associates Affiliate Disclosure
            </h2>
            <p>
              {hubData.brandName} (kinfinds.com and all connected subdomains including cats.kinfinds.com, kitchen.kinfinds.com, and desk.kinfinds.com) participates in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by linking to Amazon.com (#ad).
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial font-bold text-lg text-[#1F1A17]">
              Digital Playbooks &amp; Checkout
            </h2>
            <p>
              Digital playbooks previewed on shop.kinfinds.com are securely processed and delivered via Gumroad. We do not store payment card details on our servers.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial font-bold text-lg text-[#1F1A17]">
              Cookies &amp; Analytics
            </h2>
            <p>
              We do not sell personal information. Standard analytics and affiliate partner links (such as Amazon and Gumroad) may use cookies to attribute referrals and measure site performance in accordance with their own privacy policies.
            </p>
          </div>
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

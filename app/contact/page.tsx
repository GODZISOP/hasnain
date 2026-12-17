import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Globe, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { SiteNav } from "@/components/portfolio/site-nav";
import { ContactForm } from "@/components/portfolio/contact-form";

export const metadata: Metadata = {
  title: "Contact Hasnain Raza — Amazon Wholesale Specialist & Business Consultant",
  description:
    "Connect with Hasnain Raza for Amazon Wholesale FBA, brand approvals, product hunting, account management, and PPC scaling via WhatsApp or email.",
};

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Brand Approvals & Account Health",
    copy: "Compliant wholesale invoices, ungating documentation, and 200+ Account Health protection.",
  },
  {
    icon: TrendingUp,
    title: "Profitable Wholesale Sourcing",
    copy: "Keepa-verified product research, authorized brand relationships, and healthy ROI margins.",
  },
  {
    icon: Sparkles,
    title: "Full Seller Central Management",
    copy: "End-to-end daily operations, PPC optimization, listing conversion, and FBA coordination.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-svh overflow-x-clip bg-[#070707] text-[#f5f5f0]">
      <SiteNav />

      <main className="px-[5vw] pt-28 pb-20 sm:pt-32 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          {/* Top back link & intro */}
          <div className="flex flex-col gap-6 border-b border-white/10 pb-10">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212] px-4 py-1.5 text-xs font-medium text-[#f5f5f0]/85 transition-colors hover:border-[#facc15] hover:text-[#facc15]"
              >
                <ArrowLeft className="size-3.5" />
                Back to Portfolio
              </Link>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs tracking-[0.2em] text-[#facc15] uppercase">
                  Contact Us · Amazon Wholesale Consultation
                </p>
                <h1 className="mt-3 text-[clamp(2.2rem,5vw,4.25rem)] leading-[0.96] font-semibold tracking-[-0.04em]">
                  Let&apos;s Scale Your{" "}
                  <span className="text-[#facc15]">Amazon Business</span> Together.
                </h1>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#a3a39a] sm:text-base">
                Whether you need brand approvals, wholesale supplier sourcing, or full Seller Central
                management—reach out directly on WhatsApp or email.
              </p>
            </div>
          </div>

          {/* Interactive Contact Form + Direct WhatsApp & Email Cards */}
          <div className="mt-10">
            <ContactForm />
          </div>

          {/* Quick Trust Highlights */}
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#101010] p-6"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#facc15]/15 text-[#facc15]">
                    <Icon className="size-5" />
                  </span>
                  <h2 className="mt-4 text-base font-semibold text-[#f5f5f0]">{item.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#a3a39a]">{item.copy}</p>
                </div>
              );
            })}
          </div>

          {/* Social Profiles Row */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href="https://www.linkedin.com/in/hasnain-raza-1aa6bb320?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#facc15]/35 bg-[#121212] px-6 py-4 text-sm font-medium text-[#facc15] transition-colors hover:bg-[#facc15]/10"
            >
              <span className="inline-flex items-center gap-3">
                <Globe className="size-4" />
                Connect on LinkedIn · Hasnain Raza
              </span>
              <ArrowUpRight className="size-4" />
            </a>

            <a
              href="https://www.facebook.com/share/19RYQxJNAt/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#facc15]/35 bg-[#121212] px-6 py-4 text-sm font-medium text-[#facc15] transition-colors hover:bg-[#facc15]/10"
            >
              <span className="inline-flex items-center gap-3">
                <Globe className="size-4" />
                Connect on Facebook · Hasnain Raza
              </span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#070707] px-[5vw] py-8 text-xs text-[#a3a39a]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="font-medium text-[#f5f5f0]">
            Hasnain Raza — Amazon Wholesale Specialist &amp; E-Commerce Professional
          </p>
          <p className="font-mono text-[#facc15]/85">
            sales25passionifyllc.com@gmail.com · +92 318 8997033
          </p>
        </div>
      </footer>
    </div>
  );
}

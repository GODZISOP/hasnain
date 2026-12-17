import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Handshake,
  PackageCheck,
  Search,
  SlidersHorizontal,
} from "lucide-react";

const coreCapabilities = [
  { label: "Brand Approval & Ungating", icon: BadgeCheck },
  { label: "Product Hunting & Research", icon: Search },
  { label: "Amazon Wholesale FBA", icon: PackageCheck },
  { label: "Account Management", icon: Briefcase },
  { label: "Amazon PPC Management", icon: BarChart3 },
  { label: "Listing Optimization", icon: SlidersHorizontal },
  { label: "Brand & Supplier Relations", icon: Handshake },
];

const achievements = [
  "Experience in the Amazon industry since 2015",
  "Worked with 100+ brands",
  "Experience with 50+ Amazon storefronts",
  "Developed 20+ exclusive seller relationships",
  "Hands-on experience in wholesale purchasing and sourcing",
  "Experience in brand approvals and ungating",
  "Product research and profitability analysis",
  "Amazon FBA business development",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#0b0b0b] px-[5vw] py-20 text-[#f5f5f0] sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top pill + two-tone editorial headline */}
        <div>
          <span className="inline-flex items-center rounded-full border border-white/15 bg-[#141414] px-3.5 py-1 font-mono text-[11px] tracking-[0.16em] text-[#facc15] uppercase">
            About Me
          </span>
          <h2 className="mt-5 max-w-[20ch] text-[clamp(2.15rem,5vw,4.35rem)] leading-[0.96] font-medium tracking-[-0.04em]">
            Hasnain Raza — <span className="text-[#facc15]">Amazon Wholesale</span>
            <br />
            <span className="text-[#facc15]">Specialist &amp; E-Commerce Pro</span>
          </h2>
        </div>

        {/* Main 2-column asymmetric spread */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Yellow-backdrop founder portrait */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#f5bf00]">
              {/* eslint-disable-next-line @next/next/no-img-element -- local static editorial portrait */}
              <img
                src="/images/hasnain-about-portrait.jpg"
                alt="Hasnain Raza — Amazon Wholesale Specialist and E-Commerce Professional"
                className="size-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(7,7,7,0.9)_0%,rgba(7,7,7,0.32)_55%,transparent_100%)] p-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#facc15] uppercase">
                  Hasnain Raza
                </p>
                <p className="mt-1 text-sm text-[#f5f5f0]/85">
                  Amazon Wholesale Specialist · Amazon Business Consultant · Since 2015
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial story + 2-card bento grid */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="space-y-5">
              <p className="text-xl leading-[1.35] font-normal tracking-[-0.02em] text-[#f5f5f0] sm:text-2xl lg:text-[1.55rem]">
                I am <span className="text-[#facc15]">Hasnain Raza</span>, an Amazon Wholesale
                Specialist and E-Commerce Professional with extensive hands-on experience in
                Amazon&apos;s business ecosystem—Wholesale FBA, Brand Approval, Product Hunting,
                Supplier Sourcing, Account Management, and Marketplace Growth Strategies.
              </p>

              <div className="grid items-center gap-6 pt-1 sm:grid-cols-12">
                <p className="text-sm leading-relaxed text-[#a3a39a] sm:col-span-8">
                  My journey in the Amazon industry started with a passion for e-commerce and
                  entrepreneurship—learning Amazon business models, researching profitable products,
                  and building trusted relationships with brands, suppliers, and distributors to
                  help sellers build sustainable businesses.
                </p>

                <div className="flex items-center sm:col-span-4 sm:justify-end">
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#141414] py-1.5 pl-4 pr-1.5 text-xs font-medium text-[#f5f5f0] transition-colors hover:border-[#facc15]/50"
                  >
                    <span className="font-mono tracking-wide text-[#f5f5f0]/85">
                      20+ Exclusive Sellers
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-full bg-[#facc15] text-[#070707] transition-transform group-hover:scale-105">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Lower 2-card bento pair */}
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Contrast light card (100+ Brands & All 7 Core Services) */}
              <div className="flex min-h-[300px] flex-col justify-between rounded-3xl bg-[#ecebe6] p-6 text-[#151515] sm:p-7">
                <div>
                  <p className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">100+</p>
                  <p className="mt-1.5 text-sm font-semibold">Worked With 100+ Brands</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c5b55]">
                    Brand approval, category ungating, wholesale sourcing, and compliant FBA
                    execution.
                  </p>
                </div>

                <div className="my-5 grid grid-cols-1 gap-x-3 gap-y-2 border-y border-[#151515]/10 py-4 min-[420px]:grid-cols-2">
                  {coreCapabilities.map((cap, idx) => {
                    const Icon = cap.icon;
                    return (
                      <div
                        key={cap.label}
                        className={`flex items-center gap-1.5 text-[11px] font-medium text-[#2a2926] ${
                          idx === coreCapabilities.length - 1 ? "min-[420px]:col-span-2" : ""
                        }`}
                      >
                        <Icon className="size-3.5 shrink-0 text-[#151515]" />
                        <span className="truncate">{cap.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#facc15] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#070707] transition-colors hover:bg-[#fde047]"
                  >
                    <span>Let&apos;s Connect</span>
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#070707] text-[#facc15] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </Link>
                </div>
              </div>

              {/* Image-backed dark/gold stat card (50+ Storefronts) */}
              <div className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-7">
                {/* eslint-disable-next-line @next/next/no-img-element -- local static strategy card photo */}
                <img
                  src="/images/hasnain-strategy-card.jpg"
                  alt="Amazon marketplace analytics and FBA strategy workspace"
                  className="absolute inset-0 size-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.16)_0%,rgba(7,7,7,0.58)_48%,rgba(7,7,7,0.94)_100%)]" />

                <div className="relative z-10">
                  <p className="text-4xl font-semibold tracking-[-0.04em] text-[#f5f5f0] sm:text-5xl">
                    50+
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#facc15]">
                    Amazon Storefronts Experience
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#f5f5f0]/80">
                    Experience in the Amazon industry since 2015, developing 20+ exclusive seller
                    relationships and end-to-end FBA business growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Experience & Achievements strip from contentt.md */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#121212] p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-[#facc15] uppercase">
            My Experience &amp; Achievements
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#f5f5f0]/90">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#facc15]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom editorial bridge heading */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-[#141414] px-3.5 py-1 font-mono text-[11px] tracking-[0.16em] text-[#facc15] uppercase">
              Track Record
            </span>
          </div>
          <p className="text-[clamp(1.65rem,3.6vw,2.75rem)] leading-[1.04] font-medium tracking-[-0.03em] sm:text-right">
            <span className="text-[#facc15]">How I build </span>
            <span className="text-[#f5f5f0]">sustainable</span>
            <br />
            <span className="text-[#f5f5f0]">Amazon wholesale businesses</span>
          </p>
        </div>
      </div>
    </section>
  );
}

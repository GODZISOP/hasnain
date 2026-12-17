import Link from "next/link";
import { ArrowUpRight, Compass, Globe, Mail, Phone, Target } from "lucide-react";
import { SiteNav } from "@/components/portfolio/site-nav";
import { PortalWithGrain } from "@/components/portfolio/portal-with-grain";
import { AboutSection } from "@/components/portfolio/about-section";
import { TrackRecordDeal } from "@/components/portfolio/track-record-deal";
import WaypointOnboarding from "@/components/ui/waypoint-onboarding";
import { VideoShowcase } from "@/components/portfolio/video-showcase";

export default function Home() {
  return (
    <div id="top" className="min-h-svh overflow-x-clip bg-[#070707] text-[#f5f5f0]">
      <SiteNav />

      <main>
        {/* 1. Opening "Portfolio" portal zoom that directly activates the GrainDissolve section upon arrival */}
        <PortalWithGrain />

        {/* 2. About Me & Brand Building Editorial Grid */}
        <AboutSection />

        {/* 3. Interactive 3D CardDeal Track Record */}
        <TrackRecordDeal />

        {/* 4. Interactive 4-Step Amazon Services & Verified Seller Central Dashboards */}
        <WaypointOnboarding finishHref="/contact" />

        {/* 5. Approach & Mission */}
        <section
          id="approach"
          className="border-t border-white/10 bg-[#0d0d0d] px-[5vw] py-24 text-[#f5f5f0] sm:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-[#141414] p-8 sm:p-10">
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-[#facc15] uppercase">
                <Compass className="size-4" />
                <span className="font-mono">My Approach</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
                Strategy Over Short-Term Tactics.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#f5f5f0]/75 sm:text-base">
                Success on Amazon requires more than finding products and making sales. It demands
                market knowledge, accurate research, strong supplier relationships, disciplined
                capital allocation, and consistent execution. Every engagement is built around
                transparency, operational clarity, and measurable long-term value.
              </p>
            </article>

            <article className="rounded-2xl border border-[#facc15]/40 bg-[#141414] p-8 sm:p-10">
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-[#facc15] uppercase">
                <Target className="size-4" />
                <span className="font-mono">My Mission</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
                Turning Opportunities Into Sustainable Businesses.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#f5f5f0]/80 sm:text-base">
                My mission is to help Amazon sellers, brands, and entrepreneurs reach their business
                goals with practical marketplace knowledge, dependable account services, and
                repeatable growth strategies—turning wholesale opportunities into lasting success.
              </p>
            </article>
          </div>
        </section>

        {/* 6. Live Video Showcase */}
        <VideoShowcase />

        {/* 7. Let's Connect */}
        <section
          id="contact"
          className="border-t border-white/10 bg-[#0d0d0d] px-[5vw] py-20 text-[#f5f5f0] sm:py-28"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-[0.2em] text-[#facc15] uppercase">
                Let&apos;s Connect
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.96] font-semibold tracking-[-0.035em]">
                Ready to Scale Your Amazon Wholesale Business?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#f5f5f0]/75 sm:text-base">
                Whether you are an Amazon seller seeking dependable operations support, a brand
                looking for structured marketplace growth, or an entrepreneur launching wholesale
                FBA, let&apos;s connect and explore working together.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#facc15] px-6 py-3 text-xs font-semibold tracking-wide text-[#070707] uppercase transition-all hover:bg-[#fde047] hover:-translate-y-0.5"
                >
                  Open Contact Us Page
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:min-w-[340px] lg:w-auto">
              <a
                href="https://wa.me/923188997033"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-[#facc15] px-5 py-4 text-sm font-semibold text-[#070707] transition-all hover:bg-[#fde047] hover:-translate-y-0.5"
              >
                <span className="inline-flex items-center gap-3">
                  <Phone className="size-4 shrink-0" />
                  WhatsApp / Call · +92 318 8997033
                </span>
                <ArrowUpRight className="size-4 shrink-0" />
              </a>

              <a
                href="mailto:sales25passionifyllc.com@gmail.com"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#facc15]/40 bg-[#121212] px-5 py-4 text-sm font-medium text-[#facc15] transition-colors hover:bg-[#facc15]/10"
              >
                <span className="inline-flex min-w-0 items-center gap-3">
                  <Mail className="size-4 shrink-0" />
                  <span className="truncate">sales25passionifyllc.com@gmail.com</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0" />
              </a>

              <a
                href="https://www.linkedin.com/in/hasnain-raza-1aa6bb320?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#facc15]/40 bg-[#121212] px-5 py-4 text-sm font-medium text-[#facc15] transition-colors hover:bg-[#facc15]/10"
              >
                <span className="inline-flex items-center gap-3">
                  <Globe className="size-4 shrink-0" />
                  LinkedIn Profile
                </span>
                <ArrowUpRight className="size-4 shrink-0" />
              </a>

              <a
                href="https://www.facebook.com/share/19RYQxJNAt/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#facc15]/40 bg-[#121212] px-5 py-4 text-sm font-medium text-[#facc15] transition-colors hover:bg-[#facc15]/10"
              >
                <span className="inline-flex items-center gap-3">
                  <Globe className="size-4 shrink-0" />
                  Facebook Profile
                </span>
                <ArrowUpRight className="size-4 shrink-0" />
              </a>
            </div>
          </div>
        </section>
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

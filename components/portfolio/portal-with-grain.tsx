"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { StickyPortalReveal } from "@/components/ui/sticky-portal-reveal";
import { GrainDissolve } from "@/components/ui/grain-dissolve";

export function PortalWithGrain() {
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("portfolio:portal-arrive", { detail: { arrived } }),
    );
  }, [arrived]);

  return (
    <div id="portal-stage" className="relative bg-[#070707]">
      <StickyPortalReveal
        word="Portfolio"
        letter={5}
        image={{
          src: "/images/hasnain-portrait.jpg",
          alt: "Hasnain Raza monochrome stipple portrait",
        }}
        imageFit="contain"
        length={1.35}
        ground="#f5bf00"
        ink="#070707"
        weight={600}
        onArriveChange={setArrived}
      >
        <div className="relative size-full bg-[#070707] text-[#f5f5f0]">
          {arrived && (
            <GrainDissolve
              src="/images/hasnain-portrait.jpg"
              alt="Hasnain Raza — Amazon Wholesale Specialist stipple portrait"
              mode="mono"
              color="#f3efe8"
              density={1.15}
              force={1.05}
              fit="contain"
            />
          )}

          {/* Top status bar positioned cleanly below fixed nav */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 px-[5vw] pt-16 sm:pt-24">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#facc15] uppercase sm:text-[11px]">
              Amazon Wholesale Specialist · Est. 2015
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-[#facc15]/30 bg-black/65 px-3 py-1 font-mono text-[11px] text-[#f5f5f0]/85 backdrop-blur-sm sm:inline-flex">
              <Sparkles className="size-3 text-[#facc15]" />
              Move pointer to disperse · Click for shockwave
            </span>
          </div>

          {/* Bottom editorial intro & yellow CTAs */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-[linear-gradient(0deg,rgba(7,7,7,0.95)_0%,rgba(7,7,7,0.62)_58%,transparent_100%)] px-[5vw] pb-[4.5svh] pt-24 sm:pb-[6svh] sm:pt-28">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#facc15] uppercase">
                  E-Commerce Professional &amp; Amazon Business Consultant
                </p>
                <h1 className="mt-2 text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.92] font-semibold tracking-[-0.045em] text-[#f5f5f0]">
                  Hasnain Raza
                </h1>
              </div>

              <div className="flex max-w-md flex-col items-start gap-4 md:items-end md:text-right">
                <p className="text-sm leading-relaxed text-[#f5f5f0]/80 sm:text-base">
                  Helping Amazon sellers, brands, and entrepreneurs build sustainable wholesale FBA
                  businesses through strategic sourcing, brand approvals, and marketplace execution.
                </p>
                <div className="pointer-events-auto flex flex-wrap items-center gap-3">
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-full bg-[#facc15] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#070707] uppercase transition-colors hover:bg-[#fde047]"
                  >
                    Explore Services
                    <ArrowDownRight className="size-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#facc15]/45 bg-black/50 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#facc15] uppercase backdrop-blur-sm transition-colors hover:bg-[#facc15]/15"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </StickyPortalReveal>

      {/* Anchor positioned at the landed end of the portal zoom */}
      <div
        id="portrait"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-svh w-full"
      />
    </div>
  );
}

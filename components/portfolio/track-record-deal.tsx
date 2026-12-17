"use client";

import { CardDeal, type DealCard } from "@/components/ui/card-deal";

const MILESTONES = [
  {
    eyebrow: "01 · Industry Tenure",
    metric: "Since 2015",
    line: "Nearly a decade of hands-on Amazon wholesale, FBA sourcing, and marketplace growth.",
  },
  {
    eyebrow: "02 · Brand Network",
    metric: "100+ Brands",
    line: "Brand approval, category ungating, and authorized distributor partnerships.",
  },
  {
    eyebrow: "03 · Operations Scale",
    metric: "50+ Storefronts",
    line: "Seller Central management, Keepa research, PPC campaigns, and conversion tuning.",
  },
  {
    eyebrow: "04 · Direct Sourcing",
    metric: "20+ Exclusive",
    line: "Long-term seller and supplier relationships built on margin and compliance.",
  },
];

const CARDS: DealCard[] = MILESTONES.map((item) => ({
  label: `${item.metric}: ${item.line}`,
  content: (
    <div className="h-full w-full rounded-[var(--radius)] border border-white/12 bg-[var(--deal-bg,#141414)] text-[var(--deal-ink,#f5f5f0)]">
      <div className="flex h-full flex-col justify-between p-5 sm:p-7">
        <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--deal-mute,#facc15)] sm:text-xs">
          {item.eyebrow}
        </span>
        <div>
          <span className="block text-[clamp(1.65rem,3.4vw,2.75rem)] leading-none font-semibold tracking-[-0.035em]">
            {item.metric}
          </span>
          <span className="mt-2.5 block max-w-[34ch] text-xs leading-relaxed text-[var(--deal-mute,#a3a39a)] sm:text-sm">
            {item.line}
          </span>
        </div>
      </div>
    </div>
  ),
}));

export function TrackRecordDeal() {
  return (
    <div id="track-record" className="border-t border-white/10 bg-[#070707] text-[#f5f5f0]">
      <CardDeal
        cards={CARDS}
        tint="#facc15"
        tintInk="#070707"
        shade="#070707"
        curl={55}
        length={2.0}
        radius={22}
      >
        {/* Black stage with warm golden bloom rising smoothly via GPU transform/opacity */}
        <div className="absolute inset-0 bg-[#070707]" />
        <div
          data-bg-glow
          className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-[110svh] will-change-transform"
          style={{
            opacity: 0.08,
            background:
              "radial-gradient(55% 62% at 50% 100%,rgba(254,240,138,0.42) 0%,rgba(250,204,21,0.24) 26%,rgba(202,138,4,0.14) 48%,rgba(7,7,7,0.85) 74%,transparent 96%)",
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18svh] bg-[linear-gradient(180deg,rgba(7,7,7,0)_0%,rgba(7,7,7,0.72)_60%,#070707_100%)]" />

        {/* Intro prompt updated via direct DOM refs (no parent CSS var invalidation) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <div data-intro className="will-change-transform">
            <p className="font-mono text-xs tracking-[0.2em] text-[#facc15] uppercase">
              Proven Track Record
            </p>
            <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-balance">
              <span className="block text-[#f5f5f0]">Numbers Backed by Execution.</span>
              <span className="block text-[#facc15]">Scroll to Deal the Grid.</span>
            </h2>
          </div>
        </div>
      </CardDeal>
    </div>
  );
}

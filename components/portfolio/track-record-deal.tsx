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
    <div className="h-full w-full rounded-[var(--radius)] border border-white/12 bg-[var(--deal-bg,#141414)] text-[var(--deal-ink,#f5f5f0)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <span className="font-mono text-[3.1cqw] tracking-[0.16em] uppercase text-[var(--deal-mute,#facc15)]">
          {item.eyebrow}
        </span>
        <div>
          <span className="block text-[9.5cqw] leading-none font-semibold tracking-[-0.035em]">
            {item.metric}
          </span>
          <span className="mt-[2.5cqw] block max-w-[78%] text-[3.6cqw] leading-[1.35] text-[var(--deal-mute,#a3a39a)]">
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
        curl={65}
        length={2.2}
        radius={22}
      >
        {/* Black stage with warm golden bloom rising as cards land */}
        <div className="absolute inset-0 bg-[#070707]" />
        <div
          className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-[110svh] will-change-transform"
          style={{
            opacity: "calc(0.08 + var(--form) * 0.92)",
            transform: "translate3d(0, calc((1 - var(--form)) * 14svh), 0)",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,rgba(254,240,138,0.45)_0%,rgba(250,204,21,0.28)_24%,rgba(202,138,4,0.16)_46%,rgba(7,7,7,0.85)_74%,transparent_96%)]" />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-[20svh] bg-[linear-gradient(180deg,rgba(7,7,7,0)_0%,rgba(7,7,7,0.72)_60%,#070707_100%)]"
          style={{ opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)" }}
        />

        {/* Intro prompt that lifts and blurs out as the first card deals in */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <div
            style={{
              opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
              transform: "translate3d(0, calc(clamp(0, var(--p) - 0.01, 0.1) * -45svh), 0)",
            }}
          >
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

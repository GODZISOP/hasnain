"use client";

import { useEffect, useRef, useState } from "react";
import { Expand, Pause, Play, Video, Volume2, VolumeX, X } from "lucide-react";

type ShowcaseVideo = {
  id: string;
  index: string;
  badge: string;
  title: string;
  metric: string;
  description: string;
  src: string;
  orientation: "landscape" | "portrait" | "square";
};

const VIDEOS: ShowcaseVideo[] = [
  {
    id: "live-sales-sync",
    index: "01",
    badge: "Seller Central + Mobile",
    title: "Live Desktop & App Sales Snapshot",
    metric: "$62,525.10 · 2,031 Units",
    description:
      "Real-time Seller Central Business Reports matched alongside the Amazon Seller mobile app—1,912 order items at $32.70 average sale.",
    src: "/videos/live-sales-sync.mp4",
    orientation: "square",
  },
  {
    id: "supplier-call",
    index: "02",
    badge: "Supplier Qualification",
    title: "Direct International Brand Discovery Call",
    metric: "Live Brand Meeting",
    description:
      "Hands-on supplier qualification call reviewing warehouse logistics, US distribution, and wholesale partnership alignment.",
    src: "/videos/supplier-call.mp4",
    orientation: "landscape",
  },
  {
    id: "marketplace-growth-reel",
    index: "03",
    badge: "Marketplace Growth",
    title: "30-Day Storefront Revenue Trajectory",
    metric: "$11,057.44 · 5.0★ Rating",
    description:
      "Live progression from 7-day to 30-day Seller Central sales across US & MX storefronts with 310 units ordered and 5.0/5 feedback.",
    src: "/videos/marketplace-growth-reel.mp4",
    orientation: "portrait",
  },
];

function VideoCard({
  item,
  onOpenModal,
}: {
  item: ShowcaseVideo;
  onOpenModal: (video: ShowcaseVideo) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setMuted(nextMuted);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#121212] transition-colors hover:border-[#facc15]/45">
      {/* Frame preserves original aspect cleanly on black stage */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#050505]">
        <video
          ref={videoRef}
          src={item.src}
          playsInline
          loop
          muted={muted}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={togglePlay}
          className="size-full cursor-pointer object-contain"
          aria-label={item.title}
        />

        {/* Top badge bar */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#facc15] uppercase backdrop-blur-sm">
            {item.index} · {item.badge}
          </span>
          <span className="rounded-full border border-[#facc15]/35 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-medium text-[#f5f5f0] backdrop-blur-sm">
            {item.metric}
          </span>
        </div>

        {/* Center play pill when paused */}
        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Play ${item.title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/15"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-[#facc15] text-[#070707] shadow-[0_12px_30px_rgba(250,204,21,0.35)] transition-transform group-hover:scale-105">
              <Play className="ml-0.5 size-6 fill-current" />
            </span>
          </button>
        )}

        {/* Bottom quick controls */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? `Pause ${item.title}` : `Play ${item.title}`}
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/80 text-[#f5f5f0] backdrop-blur-sm transition-colors hover:border-[#facc15] hover:text-[#facc15]"
            >
              {playing ? <Pause className="size-4" /> : <Play className="ml-0.5 size-4" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? `Unmute ${item.title}` : `Mute ${item.title}`}
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/80 text-[#f5f5f0] backdrop-blur-sm transition-colors hover:border-[#facc15] hover:text-[#facc15]"
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              videoRef.current?.pause();
              onOpenModal(item);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-3.5 py-1.5 text-[11px] font-semibold text-[#070707] transition-colors hover:bg-[#fde047]"
          >
            <Expand className="size-3.5" />
            Full View
          </button>
        </div>
      </div>

      {/* Caption & metrics */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#f5f5f0] sm:text-xl">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#a3a39a]">
            {item.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState<ShowcaseVideo | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  return (
    <section
      id="videos"
      className="border-t border-white/10 bg-[#070707] px-[5vw] py-20 text-[#f5f5f0] sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414] px-3.5 py-1 font-mono text-[11px] tracking-[0.16em] text-[#facc15] uppercase">
              <Video className="size-3.5" />
              <span>Live Video Proof</span>
            </div>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.5rem)] leading-[0.98] font-semibold tracking-[-0.035em]">
              Operations in Action.{" "}
              <span className="text-[#facc15]">Real Calls &amp; Results.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#a3a39a] sm:text-base">
            Watch verified Seller Central sales walk-throughs, live supplier qualification meetings,
            and storefront revenue execution—play inline or open full view with audio controls.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((item) => (
            <VideoCard key={item.id} item={item} onOpenModal={setActiveVideo} />
          ))}
        </div>
      </div>

      {/* Fullscreen responsive video modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#facc15]/40 bg-[#0d0d0d] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#facc15] uppercase">
                  {activeVideo.badge} · {activeVideo.metric}
                </p>
                <h3 className="truncate text-sm font-semibold text-[#f5f5f0] sm:text-base">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#181818] text-[#f5f5f0] transition-colors hover:border-[#facc15] hover:text-[#facc15]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-hidden bg-black p-2 sm:p-4">
              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="max-h-[75svh] w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

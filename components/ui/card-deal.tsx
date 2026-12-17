"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type DealCard = {
  /** Card visual content. Uses --deal-bg, --deal-ink, and --deal-mute with dark fallbacks. */
  content: ReactNode;
  /** Accessible description for screen readers. */
  label: string;
};

type Props = {
  cards: DealCard[];
  columns?: number;
  aspect?: number;
  radius?: number;
  length?: number;
  tint?: string;
  tintInk?: string;
  shade?: string;
  curl?: number;
  headroom?: number;
  footroom?: number;
  children?: ReactNode;
  className?: string;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Pure GPU-composited card deal grid.
 * Each card flies along a smooth 3D arc using only transform + opacity (zero recursive clip-path strips,
 * zero animated mask-image gradients, zero per-frame layout/container-query invalidations).
 */
export function CardDeal({
  cards,
  columns = 2,
  aspect = 0.6,
  radius = 24,
  length = 2.0,
  tint = "#facc15",
  tintInk = "#070707",
  shade = "#070707",
  curl = 60,
  headroom = 0.16,
  footroom = 0.12,
  children,
  className = "",
}: Props) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const settings = useRef({
    columns,
    aspect,
    length,
    curl,
    headroom,
    footroom,
  });

  useEffect(() => {
    settings.current = { columns, aspect, length, curl, headroom, footroom };
  });

  useEffect(() => {
    const sec = section.current!;
    const pane = panel.current!;
    const els = [...pane.querySelectorAll<HTMLDivElement>("[data-card]")];
    const tintEls = els.map((el) =>
      el.querySelector<HTMLDivElement>("[data-tint]"),
    );
    const light = pane.querySelector<HTMLDivElement>("[data-light]")!;
    const bgGlow = pane.querySelector<HTMLDivElement>("[data-bg-glow]");
    const intro = pane.querySelector<HTMLDivElement>("[data-intro]");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = els.length;
    let raf = 0;
    let then = performance.now();
    let P = -1;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let grid: { x: number; y: number }[] = [];
    let overflow = 0;
    let side: number[] = [];
    let box = { x: 0, y: 0, w: 0, h: 0 };
    const glow = { x: 0, y: 0, tx: 0, ty: 0 };

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      if (!W || !H) return;
      const { columns, aspect, length, headroom, footroom } = settings.current;
      const phone = W < 640;
      const cols = phone ? 1 : Math.min(columns, n);
      const rows = Math.ceil(n / cols);
      const gap = phone ? 14 : Math.min(22, Math.max(12, W * 0.014));
      const availW = Math.min(W * 0.9, 1100);
      const availH = H * (1 - headroom - footroom);
      const w = phone
        ? Math.min(availW, 520)
        : Math.min(
            (availW - gap * (cols - 1)) / cols,
            (availH - gap * (rows - 1)) / rows / aspect,
          );
      size = { w, h: w * aspect };
      const totalW = cols * w + (cols - 1) * gap;
      const totalH = rows * size.h + (rows - 1) * gap;
      overflow = Math.max(0, totalH - availH);
      const top = H * headroom + Math.max(0, (availH - totalH) / 2) - H / 2;
      side = els.map((_, i) =>
        cols === 1 ? (i % 2 ? 1 : -1) : i % cols < cols / 2 ? -1 : 1,
      );
      grid = els.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return {
          x: -totalW / 2 + c * (w + gap) + w / 2,
          y: top + r * (size.h + gap) + size.h / 2,
        };
      });
      box = { x: -totalW / 2, y: top, w: totalW, h: totalH };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      pane.style.perspective = `${Math.max(900, W * 1.1)}px`;
      sec.style.height = `calc(${length} * 100svh + ${Math.round(overflow * 1.5)}px)`;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const curlTilt = Math.min(1, settings.current.curl / 100);

      const rect = sec.getBoundingClientRect();
      const target = reduced
        ? 1
        : clamp(-rect.top / Math.max(1, rect.height - H));
      // Direct, responsive follow with subtle smoothing — never sluggish
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 20));
      if (Math.abs(target - P) < 0.001) P = target;

      if (intro) {
        const introFade = clamp(1 - (P - 0.01) * 11);
        const introLift = clamp(P - 0.01, 0, 0.1) * -45;
        intro.style.opacity = introFade.toFixed(3);
        intro.style.transform = `translate3d(0, ${introLift.toFixed(2)}svh, 0)`;
      }

      const START = 0.04;
      const FLIGHT = n > 1 ? (0.8 - START) / (1 + (n - 1) * 0.32) : 0.76;
      const STEP = FLIGHT * 0.32;
      const pt = clamp(
        (P - (START + FLIGHT * 0.8)) / (0.95 - (START + FLIGHT * 0.8)),
      );
      const pan = overflow * smooth(pt);

      let landed = 0;
      for (let i = 0; i < n; i++) {
        const el = els[i];
        const g = { x: grid[i].x, y: grid[i].y - pan };
        const s = side[i];
        const run = reduced ? 9 : (P - START - i * STEP) / FLIGHT;
        const t = clamp(run);

        if (t <= 0) {
          el.style.visibility = "hidden";
          continue;
        }

        const e = 1 - (1 - t) ** 1.45;
        const u = 1 - e;
        const fromX = g.x + s * W * 0.2;
        const fromY = H / 2 + size.h * 0.75 + H * 0.08;
        const viaX = g.x + s * W * 0.03;
        const viaY = g.y + H * 0.3;
        const x = u * u * fromX + 2 * u * e * viaX + e * e * g.x;
        const y = u * u * fromY + 2 * u * e * viaY + e * e * g.y;
        const z = Math.sin(Math.PI * t) * 110;

        const v = (1 - t) ** 1.5;
        const rx = 24 * curlTilt * v;
        const ry = -s * 42 * curlTilt * v ** 1.3;
        const rz = -s * 34 * curlTilt * v ** 1.2;

        el.style.visibility = "visible";
        el.style.opacity = clamp(t * 4, 0, 1).toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;

        const tintEl = tintEls[i];
        if (tintEl) {
          const fill = reduced
            ? 0
            : smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)));
          tintEl.style.opacity = fill.toFixed(3);
        }

        landed += smooth(clamp((t - 0.6) / 0.4)) / n;
      }

      if (bgGlow) {
        bgGlow.style.opacity = (0.08 + landed * 0.92).toFixed(3);
        bgGlow.style.transform = `translate3d(0, ${((1 - landed) * 14).toFixed(2)}svh, 0)`;
      }

      const k = 1 - Math.exp(-dt * 10);
      glow.x += (glow.tx - glow.x) * k;
      glow.y += (glow.ty - glow.y) * k;
      light.style.opacity = landed.toFixed(3);
      light.style.transform = `translate3d(${glow.x.toFixed(1)}px, ${glow.y.toFixed(1)}px, 0)`;

      const moving =
        Math.abs(target - P) > 1e-3 ||
        Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.75;
      if (visible && moving) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(sec);
    window.addEventListener("scroll", wake, { passive: true });

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    wake();

    const onMove = (e: PointerEvent) => {
      const b = pane.getBoundingClientRect();
      glow.tx = e.clientX - b.left - b.width / 2;
      glow.ty = e.clientY - b.top - b.height / 2;
      wake();
    };
    const onLeave = () => {
      glow.tx = 0;
      glow.ty = box.y + box.h / 2;
      wake();
    };
    onLeave();
    pane.addEventListener("pointermove", onMove);
    pane.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", wake);
      ro.disconnect();
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
    };
  }, [cards.length]);

  return (
    <section
      ref={section}
      className={`relative ${className}`}
      style={{ height: `calc(${length} * 100svh)` }}
    >
      <div
        ref={panel}
        className="sticky top-0 h-svh overflow-hidden"
        style={
          {
            "--tint": tint,
            "--tint-ink": tintInk,
            "--shade": shade,
            "--radius": `${radius}px`,
          } as CSSProperties
        }
      >
        {children}

        {/* Pre-rendered radial glow moved solely via GPU translate3d */}
        <div
          data-light
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -mt-[34vmax] -ml-[34vmax] size-[68vmax] will-change-transform"
          style={{
            opacity: 0,
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--tint) 85%, white) 0%, color-mix(in srgb, var(--tint) 38%, transparent) 42%, transparent 72%)",
          }}
        />

        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-0 w-0"
          aria-hidden="true"
        >
          {cards.map((card, i) => (
            <div
              key={i}
              data-card
              className="absolute top-0 left-0 overflow-hidden will-change-transform"
              style={{
                borderRadius: "var(--radius)",
                visibility: "hidden",
              }}
            >
              <div className="absolute inset-0">{card.content}</div>
              <div
                data-tint
                className="pointer-events-none absolute inset-0 will-change-[opacity]"
                style={{
                  opacity: 0,
                  ["--deal-bg" as string]: "var(--tint)",
                  ["--deal-ink" as string]: "var(--tint-ink)",
                  ["--deal-mute" as string]:
                    "color-mix(in srgb, var(--tint-ink) 74%, transparent)",
                }}
              >
                {card.content}
              </div>
            </div>
          ))}
        </div>

        <ul className="sr-only">
          {cards.map((c, i) => (
            <li key={i}>{c.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CardDeal;

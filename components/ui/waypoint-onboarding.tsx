"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode } from "react"
import { X, ZoomIn } from "lucide-react"

/**
 * WaypointOnboarding
 *
 * A four-step onboarding / workflow strip tailored for Hasnain Raza's Black & Yellow
 * Amazon Wholesale portfolio: Audit, Sourcing, ROI, and Scale.
 */

export interface WaypointStep {
  /** Short name in the step rail. */
  rail: string
  /** Title; it wraps to balanced lines. */
  title: string
  body: string
  /** Label of the main button on this step. */
  cta: string
}

export interface WaypointOnboardingProps {
  /** Copy for the four steps. The card scenes are fixed, so keep four. */
  steps?: WaypointStep[]
  /** The name in the top row. */
  brand?: string
  /** Where the last step's button goes. */
  finishHref?: string
  /** Component height, a definite length. */
  height?: string
  className?: string
  style?: CSSProperties
}

const DEFAULT_FINISH_HREF = "https://wa.me/923188997033"

const DEFAULT_STEPS: WaypointStep[] = [
  {
    rail: "Approvals",
    title: "Brand approval, ungating & compliance",
    body: "Unlock restricted brands and categories with compliant wholesale invoices and verified supplier documentation—maintaining healthy US & MX Account Health ratings.",
    cta: "Next: Sourcing",
  },
  {
    rail: "Wholesale",
    title: "Product hunting & Wholesale FBA sourcing",
    body: "Data-backed Keepa research, supplier outreach, and bulk price negotiations—backed by multi-marketplace Seller Central account health oversight.",
    cta: "Next: Sales & ROI",
  },
  {
    rail: "Growth",
    title: "Marketplace sales, PPC & listing optimization",
    body: "Full Seller Central execution across Sponsored Products, keyword indexing, and conversion optimization driving measurable ordered product sales.",
    cta: "See Daily Ops",
  },
  {
    rail: "Scale",
    title: "End-to-end Amazon account management",
    body: "Daily account operations, inventory monitoring, supplier relationships, and policy compliance protecting 50+ storefronts and 100+ brand partnerships.",
    cta: "Start on WhatsApp",
  },
]

// #region motion
/** Strip spring: critically damped, settles in about 0.4 s. */
export const OMEGA = 12
/** The front tiles chase the strip with a slightly stiffer spring, so they trail it by a beat. */
export const FRONT_OMEGA = 14
/** Copy swap, seconds: the old line leaves in EXIT, the new one starts after ENTER_DELAY. */
export const EXIT = 0.16
export const ENTER = 0.26
export const ENTER_DELAY = 0.16
/** A flick this fast (steps per second) moves one step even if the drag was short. */
export const FLICK = 0.9

/** One critically damped spring step, sub-stepped so large frame gaps stay stable. */
export function springStep(x: number, v: number, target: number, omega: number, dt: number): [number, number] {
  let n = Math.max(1, Math.ceil(dt / (1 / 120)))
  const h = dt / n
  while (n-- > 0) {
    const a = omega * omega * (target - x) - 2 * omega * v
    v += a * h
    x += v * h
  }
  return [x, v]
}

/** Beyond the first and last step a drag only moves a third as far. */
export function rubber(raw: number, count: number): number {
  if (raw < 0) return raw * 0.33
  if (raw > count - 1) return count - 1 + (raw - (count - 1)) * 0.33
  return raw
}

/** Where a released drag settles: one step at most, a flick counts, never past the ends. */
export function snapTarget(start: number, p: number, vel: number, count: number): number {
  let t = Math.round(p)
  if (Math.abs(vel) > FLICK && t === start) t = start + (vel > 0 ? 1 : -1)
  t = Math.max(start - 1, Math.min(start + 1, t))
  return Math.max(0, Math.min(count - 1, t))
}

/** Place of copy item i while step s is shown: before it (left), on, or after it (right). */
export function copyState(i: number, s: number): "is-prev" | "is-on" | "is-next" {
  return i < s ? "is-prev" : i > s ? "is-next" : "is-on"
}
// #endregion

/** A 21 x 21 pass code: three finder squares and a fixed scatter. */
const QR = (() => {
  let d = ""
  let seed = 11
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  const finder = (x: number, y: number) => x < 8 && y < 8
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 21; x++) {
      if (finder(x, y) || finder(20 - x, y) || finder(x, 20 - y)) continue
      if (rnd() > 0.5) d += "M" + x + " " + y + "h1v1h-1z"
    }
  }
  for (const [fx, fy] of [[0, 0], [14, 0], [0, 14]]) {
    d += "M" + fx + " " + fy + "h7v7h-7zM" + (fx + 1) + " " + (fy + 1) + "v5h5v-5zM" + (fx + 2) + " " + (fy + 2) + "h3v3h-3z"
  }
  return d
})()

/** Worn ink masks every stamp: small SVG noise tile. */
const WORN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Cfilter id='w'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='4' seed='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -4.2 0 0 0 2.75'/%3E%3C/filter%3E%3Crect width='150' height='150' filter='url(%23w)'/%3E%3C/svg%3E\")"

const CSS =
  ".wo-root{position:relative;box-sizing:border-box;width:100%;overflow:hidden;container-type:size;font-family:var(--font-sans),'Segoe UI',system-ui,sans-serif;-webkit-font-smoothing:antialiased}" +
  ".wo-root *,.wo-root *::before,.wo-root *::after{box-sizing:border-box}" +
  ".wo-frame{position:absolute;inset:0;display:grid;grid-template-columns:100%;grid-template-rows:auto auto minmax(0,1fr) auto;" +
  "grid-template-areas:'head' 'copy' 'stage' 'foot';padding:20px 0 20px;--g:clamp(20px,5.2cqw,40px);--pad:20px;" +
  "background:radial-gradient(90% 60% at 50% 100%,rgba(250,204,21,.16) 0%,rgba(250,204,21,0) 75%),linear-gradient(#0b0b0b,#070707)}" +
  ".wo-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  ".wo-head{grid-area:head;display:flex;align-items:center;gap:10px;padding:0 var(--g);font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;line-height:1;color:var(--color-muted-foreground)}" +
  ".wo-dot{width:7px;height:7px;border-radius:50%;background:#facc15;flex:none}" +
  ".wo-rule{flex:1;height:1px;background:var(--color-border)}" +
  ".wo-count{font-variant-numeric:tabular-nums;letter-spacing:.06em;color:#facc15}" +
  ".wo-copy{grid-area:copy;padding:clamp(14px,3cqh,26px) var(--g) 0;display:flex;flex-direction:column;gap:clamp(8px,1.6cqh,14px)}" +
  ".wo-stack{display:grid}.wo-stack>*{grid-area:1/1}" +
  ".wo-t{margin:0;opacity:0;transition:opacity .16s ease-in,transform .16s ease-in}" +
  ".wo-t.is-prev{transform:translateX(-16px)}.wo-t.is-next{transform:translateX(16px)}" +
  ".wo-t.is-on{opacity:1;transform:translateX(0);transition:opacity .26s cubic-bezier(.2,.7,.2,1) .16s,transform .26s cubic-bezier(.2,.7,.2,1) .16s}" +
  ".wo-h{font-size:clamp(27px,3.5cqw,54px);font-weight:600;line-height:1.12;letter-spacing:-.025em;text-wrap:balance;max-width:11.5em;padding-bottom:.14em;color:#f5f5f0}" +
  ".wo-b{font-size:clamp(15px,1.25cqw,17px);line-height:1.5;color:var(--color-muted-foreground);max-width:34em}" +
  ".wo-stage{grid-area:stage;position:relative;overflow:hidden;container-type:size;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;" +
  "--s:min(100cqh,96cqw);--sp:calc(var(--s) * .97);--mx:0;--my:0;" +
  "-webkit-mask-image:linear-gradient(to right,transparent,#000 3%,#000 97%,transparent);mask-image:linear-gradient(to right,transparent,#000 3%,#000 97%,transparent)}" +
  ".wo-stage.is-drag{cursor:grabbing}" +
  ".wo-stage:focus-visible{outline:2px solid #facc15;outline-offset:-4px}" +
  ".wo-probe{position:absolute;left:0;top:0;width:var(--sp);height:0;visibility:hidden}" +
  ".wo-scene{position:absolute;left:calc(50% - var(--s) / 2);top:calc(50% - var(--s) / 2);width:var(--s);height:var(--s);pointer-events:none}" +
  ".wo-card{--k:1;--rk:9;position:absolute;overflow:hidden;left:calc(var(--x) * var(--s) / 100);top:calc(var(--y) * var(--s) / 100);width:calc(var(--w) * var(--s) / 100);" +
  "height:calc(var(--h) * var(--s) / 100);border-radius:calc(var(--s) * .04);padding:calc(var(--s) * .035);display:flex;flex-direction:column;" +
  "color:#151515;font-size:max(10px,calc(var(--s) * .028));line-height:1.25;will-change:transform,opacity;backface-visibility:hidden;" +
  "transform:translate3d(calc(var(--o) * var(--sp) * var(--k) + var(--mx) * var(--z) * 0.25px),calc(var(--my) * var(--z) * 0.25px),0) rotate(calc(var(--r) * 1deg + var(--o) * var(--rk) * 1deg));" +
  "opacity:clamp(0,calc(3.6 - var(--a) * 1.8),1);box-shadow:0 1px 0 rgba(0,0,0,.22),0 calc(var(--s) * .014) calc(var(--s) * .04) rgba(0,0,0,.45)}" +
  ".wo-c{align-items:center;text-align:center;padding-top:calc(var(--s) * .1)}" +
  ".wo-front{--o:var(--o2);--k:1.2;--rk:4;opacity:clamp(0,calc(1 - var(--a2) * 1.5),1);box-shadow:0 1px 1px rgba(0,0,0,.28),0 calc(var(--s) * .02) calc(var(--s) * .05) rgba(0,0,0,.52)}" +
  ".wo-glass{background:rgba(255,252,240,.94);border:1px solid rgba(250,204,21,.4)}" +
  ".wo-orange{background:#facc15}.wo-peach{background:#ecebe6}.wo-lilac{background:#e2e0d9}.wo-yellow{background:#f5bf00}.wo-pale{background:#fef08a}.wo-paper{background:#fafaf7}" +
  ".wo-soft{border-radius:calc(var(--s) * .07)}" +
  ".wo-date{font-size:max(9px,calc(var(--s) * .021));color:rgba(21,21,21,.62);font-weight:600;letter-spacing:.01em;white-space:nowrap}" +
  ".wo-caps{font-size:max(9px,calc(var(--s) * .019));color:rgba(21,21,21,.56);font-weight:700;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}" +
  ".wo-chip{display:block;width:fit-content;max-width:100%;margin:.35em 0 .3em;font-size:max(13px,calc(var(--s) * .05));font-weight:800;line-height:1.24;letter-spacing:-.01em;transform:rotate(var(--cr,-6deg))}" +
  ".wo-chip>span{white-space:nowrap;background:#070707;color:#facc15;padding:.06em .28em .1em;border-radius:.12em;-webkit-box-decoration-break:clone;box-decoration-break:clone}" +
  ".wo-pin{display:flex;align-items:center;gap:.35em;font-size:max(9px,calc(var(--s) * .021));color:rgba(21,21,21,.72);font-weight:600;white-space:nowrap}" +
  ".wo-pin svg{width:1.05em;height:1.05em;flex:none}" +
  ".wo-ev{display:flex;flex-direction:column;align-items:flex-start;gap:.3em;margin-top:.9em}" +
  ".wo-ev-t{font-weight:700;font-size:max(11px,calc(var(--s) * .033));white-space:nowrap}" +
  ".wo-tags{display:flex;align-items:center;gap:.5em;white-space:nowrap}" +
  ".wo-via{display:inline-flex;align-items:center;gap:.3em;font-size:max(9px,calc(var(--s) * .022));color:rgba(21,21,21,.75)}" +
  ".wo-via svg{width:1.2em;height:1.2em}" +
  ".wo-pill{display:inline-block;padding:.22em .6em;border-radius:.5em;background:rgba(7,7,7,.08);font-size:max(9px,calc(var(--s) * .021));font-weight:600;color:#151515}" +
  ".wo-outline{display:inline-flex;align-items:center;gap:.4em;padding:.4em .7em;border:1.5px solid #151515;border-radius:.6em;font-size:max(9px,calc(var(--s) * .021));font-weight:600}" +
  ".wo-outline.is-dark{background:#151515;color:#facc15}" +
  ".wo-outline svg{width:1.15em;height:1.15em}" +
  ".wo-tile{justify-content:space-between}" +
  ".wo-tile-h{font-weight:700;font-size:max(11px,calc(var(--s) * .036))}" +
  ".wo-tile-b{display:flex;align-items:flex-end;justify-content:space-between;gap:.4em}" +
  ".wo-num{display:flex;flex-direction:column;line-height:1}" +
  ".wo-big{font-size:max(20px,calc(var(--s) * .075));font-weight:700;letter-spacing:-.02em;line-height:1}" +
  ".wo-unit{font-size:max(9px,calc(var(--s) * .022));color:rgba(21,21,21,.65);margin-top:.25em;font-weight:600}" +
  ".wo-obj{width:calc(var(--s) * .11);height:calc(var(--s) * .11);flex:none;overflow:visible}" +
  ".wo-amt{display:flex;flex-direction:column;gap:.15em;padding:.55em 0}" +
  ".wo-amt b{font-size:max(12px,calc(var(--s) * .04));font-weight:700;letter-spacing:-.01em}" +
  ".wo-amt small{font-size:max(9px,calc(var(--s) * .019));color:rgba(21,21,21,.56)}" +
  ".wo-total .wo-chip{--cr:0deg;font-size:max(15px,calc(var(--s) * .056));margin:0 0 .15em}" +
  ".wo-cost{font-size:max(12px,calc(var(--s) * .04));font-weight:600;white-space:nowrap}" +
  ".wo-note{align-self:flex-start;margin-top:.5em;padding:.25em .55em;border-radius:.4em;background:rgba(21,21,21,.08);font-size:max(9px,calc(var(--s) * .019));color:rgba(21,21,21,.74);white-space:nowrap}" +
  ".wo-cols{display:flex;justify-content:space-between;margin-top:auto}.wo-cols>span{display:flex;flex-direction:column;gap:.15em}" +
  ".wo-cols b{font-size:max(13px,calc(var(--s) * .042));font-weight:700;letter-spacing:-.02em}.wo-cols b sup{font-size:.5em;font-weight:600;margin-left:.1em}" +
  ".wo-cols small{font-size:max(9px,calc(var(--s) * .02));color:rgba(21,21,21,.6);line-height:1.2}" +
  ".wo-chev{align-self:center;width:calc(var(--s) * .03);height:calc(var(--s) * .03);margin-top:.4em;opacity:.45}" +
  ".wo-plan{padding:calc(var(--s) * .05)}" +
  ".wo-plan .wo-chip{--cr:-4deg;font-size:max(14px,calc(var(--s) * .054))}" +
  ".wo-day{align-self:flex-start;padding:.2em .5em;border-radius:.4em;background:rgba(7,7,7,.08);font-size:max(9px,calc(var(--s) * .021));font-weight:600;color:#151515}" +
  ".wo-item{display:grid;grid-template-columns:.9em 1fr;column-gap:.5em;row-gap:.35em;margin-top:1em;align-items:center}" +
  ".wo-item>*{grid-column:2}.wo-item>i{grid-column:1;grid-row:2;width:.45em;height:.45em;border-radius:50%;background:#151515;justify-self:center}" +
  ".wo-time{font-size:max(9px,calc(var(--s) * .02));color:rgba(21,21,21,.58);font-weight:600}" +
  ".wo-notif{flex-direction:column;justify-content:center;gap:.2em;padding:calc(var(--s) * .028) calc(var(--s) * .035)}" +
  ".wo-app{display:flex;align-items:center;gap:.5em;margin-bottom:.15em}" +
  ".wo-icon{width:calc(var(--s) * .055);height:calc(var(--s) * .055);border-radius:24%;background:#070707;color:#facc15;display:grid;place-items:center;font-weight:800;font-size:max(8px,calc(var(--s) * .02));line-height:.9;flex:none}" +
  ".wo-notif strong{font-weight:700;font-size:max(11px,calc(var(--s) * .032));white-space:nowrap}" +
  ".wo-notif span.wo-sub{font-size:max(10px,calc(var(--s) * .028));color:rgba(21,21,21,.65);white-space:nowrap}" +
  ".wo-qr{width:100%;aspect-ratio:1;display:block}" +
  ".wo-qrcap{margin-top:.4em;text-align:center}" +
  ".wo-shot{padding:0!important;background:#111111;border:1.5px solid rgba(250,204,21,.45);pointer-events:auto;cursor:zoom-in;transition:border-color .2s ease;--mx:0;--my:0}" +
  ".wo-shot:hover{border-color:#facc15}" +
  ".wo-shot-zoom{position:absolute;top:.55em;right:.55em;display:inline-flex;align-items:center;gap:.3em;padding:.24em .58em;border-radius:999px;background:rgba(7,7,7,.82);border:1px solid rgba(250,204,21,.45);color:#facc15;font-size:max(8px,calc(var(--s) * .017));font-weight:700;letter-spacing:.05em;text-transform:uppercase;backdrop-filter:blur(4px);pointer-events:none}" +
  ".wo-shot-zoom svg{width:1.1em;height:1.1em}" +
  ".wo-shot-img{width:100%;flex:1;min-height:0;object-fit:cover;object-position:top center;display:block;pointer-events:none;user-select:none}" +
  ".wo-shot-bar{display:flex;align-items:center;justify-content:space-between;gap:.4em;padding:.48em .7em;background:#090909;color:#f5f5f0;border-top:1px solid rgba(255,255,255,.1)}" +
  ".wo-shot-bar strong{font-size:max(9px,calc(var(--s) * .022));font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".wo-shot-bar span{font-size:max(8px,calc(var(--s) * .018));font-weight:700;color:#facc15;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}" +
  ".wo-stamp{position:absolute;overflow:visible;-webkit-mask-image:" + WORN + ";mask-image:" + WORN + ";-webkit-mask-size:150px;mask-size:150px;color:rgba(21,21,21,.82)}" +
  ".wo-stamp .red{fill:rgba(160,32,28,.92)}" +
  ".wo-foot{grid-area:foot;padding:clamp(10px,2cqh,18px) var(--g) 0;display:flex;flex-direction:column;gap:clamp(10px,2cqh,16px)}" +
  ".wo-rail{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0;padding:0;list-style:none}" +
  ".wo-rail li{display:flex}" +
  ".wo-seg{flex:1;display:flex;flex-direction:column;gap:8px;padding:6px 0;border:0;background:none;color:var(--color-muted-foreground);font:inherit;font-size:clamp(10px,2.5cqw,12px);font-weight:600;letter-spacing:.06em;" +
  "text-transform:uppercase;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
  ".wo-seg[aria-current=step]{color:#facc15}" +
  ".wo-seg>span:first-child{position:relative;display:block;height:3px;border-radius:2px;background:var(--color-border);overflow:hidden}" +
  ".wo-seg>span:first-child>span{position:absolute;inset:0;background:#facc15;transform-origin:0 50%;transform:scaleX(var(--f,0))}" +
  ".wo-seg:focus-visible{outline:2px solid #facc15;outline-offset:3px;border-radius:4px}" +
  ".wo-ctas{display:flex;gap:10px}" +
  ".wo-back{flex:none;width:54px;height:54px;border-radius:15px;border:1.5px solid rgba(250,204,21,.35);background:#141414;color:#facc15;display:grid;place-items:center;" +
  "cursor:pointer;transition:opacity .25s ease,border-color .2s ease,background-color .2s ease}" +
  ".wo-back:hover{border-color:#facc15;background:#1c1c1c}" +
  ".wo-back:disabled{opacity:.35;cursor:default}.wo-back:disabled:hover{border-color:rgba(250,204,21,.35);background:#141414}" +
  ".wo-back svg{width:18px;height:18px}" +
  ".wo-back:focus-visible{outline:2px solid #facc15;outline-offset:3px}" +
  ".wo-go{position:relative;flex:1;display:grid;min-width:0}" +
  ".wo-btn{grid-area:1/1;height:54px;border:0;border-radius:15px;background:#facc15;color:#070707;font:inherit;font-size:clamp(15px,1.25cqw,17px);font-weight:700;cursor:pointer;" +
  "display:grid;place-items:center;text-decoration:none;transition:background-color .2s ease,transform .2s cubic-bezier(.2,.7,.2,1)}" +
  ".wo-btn:active{transform:translateY(1px)}" +
  ".wo-btn:focus-visible{outline:2px solid #facc15;outline-offset:3px}" +
  ".wo-btn>span{grid-area:1/1;display:flex;align-items:center;gap:8px;white-space:nowrap}" +
  ".wo-btn svg{width:16px;height:16px}" +
  ".wo-link{background:transparent}.wo-go:hover .wo-main{background:#fde047}" +
  ".wo-btn.is-off{pointer-events:none}" +
  ".wo-copy,.wo-foot,.wo-head{transition:opacity .5s ease,transform .6s cubic-bezier(.2,.7,.2,1)}" +
  ".wo-root:not(.is-in) .wo-head,.wo-root:not(.is-in) .wo-copy,.wo-root:not(.is-in) .wo-foot{opacity:0;transform:translateY(10px)}" +
  ".wo-root.is-in .wo-copy{transition-delay:.12s}.wo-root.is-in .wo-foot{transition-delay:.3s}" +
  "@container (min-width: 880px){" +
  ".wo-frame{--pad:clamp(26px,5cqh,52px);grid-template-columns:minmax(0,41%) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;" +
  "grid-template-areas:'head stage' 'copy stage' 'foot stage';padding:var(--pad) 0 var(--pad) var(--g);--g:clamp(32px,4.4cqw,72px);" +
  "background:radial-gradient(60% 75% at 74% 58%,rgba(250,204,21,.16) 0%,rgba(250,204,21,0) 70%),linear-gradient(100deg,#0b0b0b,#070707)}" +
  ".wo-head,.wo-copy,.wo-foot{padding-left:0;padding-right:clamp(28px,3.4cqw,64px)}" +
  ".wo-copy{align-self:center;padding-top:0;gap:clamp(14px,2.4cqh,22px)}" +
  ".wo-stage{margin:calc(var(--pad) * -1) 0;--s:min(86cqh,70cqw);--sp:calc(var(--s) * 1.02);" +
  "-webkit-mask-image:linear-gradient(to right,transparent,#000 9%);mask-image:linear-gradient(to right,transparent,#000 9%)}" +
  ".wo-scene{left:calc(47% - var(--s) / 2)}" +
  ".wo-ctas{max-width:380px}}" +
  "@container (min-width: 600px) and (max-width: 879px){.wo-stage{--s:min(100cqh,72cqw);--sp:calc(var(--s) * 1.1)}}" +
  "@media (prefers-reduced-motion: reduce){.wo-t,.wo-t.is-on,.wo-copy,.wo-foot,.wo-head,.wo-btn,.wo-back{transition:none!important}}"

type ShotInfo = {
  src: string
  alt: string
  title: string
  metric: string
}

type CardProps = {
  x: number
  y: number
  w: number
  h: number
  r: number
  z: number
  cls: string
  front?: boolean
  onClick?: () => void
  children?: ReactNode
}

function Card({ x, y, w, h, r, z, cls, front, onClick, children }: CardProps) {
  return (
    <div
      className={"wo-card " + cls + (front ? " wo-front" : "")}
      style={{ "--x": x, "--y": y, "--w": w, "--h": h, "--r": r, "--z": z } as CSSProperties}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                e.stopPropagation()
                onClick()
              }
            }
          : undefined
      }
    >
      {children}
    </div>
  )
}

function Chip({ lines, cr }: { lines: string[]; cr?: number }) {
  return (
    <span className="wo-chip" style={cr == null ? undefined : ({ "--cr": cr + "deg" } as CSSProperties)}>
      {lines.map((l, i) => (
        <span key={i}>
          {l}
          {i < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </span>
  )
}

function Pin({ children }: { children: ReactNode }) {
  return (
    <span className="wo-pin">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15Z" fill="currentColor" />
        <circle cx="8" cy="6.5" r="1.8" fill="#fff" />
      </svg>
      {children}
    </span>
  )
}

type StampKind = "port" | "ring" | "oval" | "tri" | "arrive"

function Stamp({ kind, top, date, sub, style }: { kind: StampKind; top: string; date: string; sub?: string; style: CSSProperties }) {
  const mono = "ui-monospace,'Courier New',monospace"
  return (
    <svg className="wo-stamp" viewBox="0 0 120 100" style={style} aria-hidden="true">
      {kind === "port" ? (
        <g fill="none" stroke="currentColor">
          <path d="M8 6 H104 L114 16 V94 H8 Z" strokeWidth="2.6" />
          <path d="M14 12 H101 L108 19 V88 H14 Z" strokeWidth="1.1" />
          <circle cx="30" cy="30" r="10" strokeWidth="1.6" />
          <text x="30" y="34.5" textAnchor="middle" fill="currentColor" stroke="none" fontSize="12" fontWeight="700" fontFamily={mono}>H</text>
          <text x="48" y="28" fill="currentColor" stroke="none" fontSize="8.5" fontWeight="700" letterSpacing="1" fontFamily={mono}>{top}</text>
          <text x="22" y="62" className="red" stroke="none" fontSize="17" fontWeight="700" letterSpacing="2" fontFamily={mono}>{date}</text>
          <path d="M20 72 H44 V86 H20 Z M25 79 H39 M34 75 L39 79 L34 83" strokeWidth="1.4" />
          <text x="52" y="82" fill="currentColor" stroke="none" fontSize="8" letterSpacing="1" fontFamily={mono}>{sub || "VERIFIED"}</text>
        </g>
      ) : null}
      {kind === "ring" ? (
        <g fill="none" stroke="currentColor">
          <circle cx="60" cy="50" r="44" strokeWidth="2.6" strokeDasharray="2 1.4" />
          <circle cx="60" cy="50" r="38" strokeWidth="1.1" />
          <circle cx="60" cy="50" r="24" strokeWidth="1.1" />
          <path id={"wo-r-" + top.replace(/\W/g, "")} d="M60 50 m-31 0 a31 31 0 1 1 62 0 a31 31 0 1 1 -62 0" stroke="none" />
          <text fill="currentColor" stroke="none" fontSize="8" fontWeight="700" letterSpacing="2.2" fontFamily={mono}>
            <textPath href={"#wo-r-" + top.replace(/\W/g, "")}>{top}</textPath>
          </text>
          <text x="60" y="47" textAnchor="middle" className="red" stroke="none" fontSize="11" fontWeight="700" fontFamily={mono}>{date}</text>
          <path d="M44 56 H76" strokeWidth="1.1" />
          <path d="M50 62 L68 54 L65 59 L71 62 L69 64 L63 62 L58 67 L57 65 L59 60 Z" fill="currentColor" stroke="none" />
        </g>
      ) : null}
      {kind === "oval" ? (
        <g fill="none" stroke="currentColor">
          <ellipse cx="60" cy="50" rx="54" ry="34" strokeWidth="2.6" />
          <ellipse cx="60" cy="50" rx="47" ry="27" strokeWidth="1" />
          <text x="60" y="38" textAnchor="middle" fill="currentColor" stroke="none" fontSize="8.5" fontWeight="700" letterSpacing="1.6" fontFamily={mono}>{top}</text>
          <text x="60" y="58" textAnchor="middle" className="red" stroke="none" fontSize="15" fontWeight="700" letterSpacing="1.5" fontFamily={mono}>{date}</text>
          <text x="60" y="70" textAnchor="middle" fill="currentColor" stroke="none" fontSize="7" letterSpacing="1.4" fontFamily={mono}>{sub || "AMAZON FBA"}</text>
        </g>
      ) : null}
      {kind === "tri" ? (
        <g fill="none" stroke="currentColor">
          <path d="M60 4 L114 94 H6 Z" strokeWidth="2.6" />
          <path d="M60 18 L101 87 H19 Z" strokeWidth="1" />
          <text x="60" y="62" textAnchor="middle" fill="currentColor" stroke="none" fontSize="8" fontWeight="700" letterSpacing="1" fontFamily={mono}>{top}</text>
          <text x="60" y="78" textAnchor="middle" className="red" stroke="none" fontSize="12" fontWeight="700" fontFamily={mono}>{date}</text>
        </g>
      ) : null}
      {kind === "arrive" ? (
        <g fill="none" stroke="currentColor">
          <rect x="6" y="8" width="108" height="84" rx="12" strokeWidth="2.6" />
          <path d="M6 32 H114 M6 70 H114" strokeWidth="1.1" />
          <text x="60" y="25" textAnchor="middle" fill="currentColor" stroke="none" fontSize="9" fontWeight="700" letterSpacing="1.8" fontFamily={mono}>{top}</text>
          <text x="60" y="58" textAnchor="middle" className="red" stroke="none" fontSize="18" fontWeight="700" letterSpacing="2" fontFamily={mono}>{date}</text>
          <text x="60" y="84" textAnchor="middle" fill="currentColor" stroke="none" fontSize="8" letterSpacing="1.6" fontFamily={mono}>{sub || "CLEARED"}</text>
        </g>
      ) : null}
    </svg>
  )
}

const st = (l: number, t: number, w: number, r: number): CSSProperties => ({ left: l + "%", top: t + "%", width: w + "%", height: "auto", transform: "rotate(" + r + "deg)" })

function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {back ? <path d="M13 8H3M7 4 3 8l4 4" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
    </svg>
  )
}

function Glyph({ kind }: { kind: "video" | "pen" | "doc" | "dots" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "video" ? <path d="M2 4.5h8v7H2zM10 7l4-2v6l-4-2" /> : null}
      {kind === "pen" ? <path d="M3 13l1-3.5 6.5-6.5 2.5 2.5L6.5 12zM9 4.5 11.5 7" /> : null}
      {kind === "doc" ? <path d="M2.5 4h4l1.5 1.5h5.5v7.5h-11z" /> : null}
      {kind === "dots" ? <path d="M4 4h3v3H4zM9 4h3v3H9zM4 9h3v3H4zM9 9h3v3H9z" /> : null}
    </svg>
  )
}

function CaseObject() {
  return (
    <svg className="wo-obj" viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="wo-case" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#facc15" />
          <stop offset="1" stopColor="#ca8a04" />
        </linearGradient>
      </defs>
      <path d="M6 26 q0-6 6-6 h4 q5 0 5 6 v14 q0 2-2 2 H8 q-2 0-2-2 Z" fill="#1f1f1f" />
      <path d="M10 20 q2-5 5 0" fill="none" stroke="#a3a39a" strokeWidth="1.6" />
      <path d="M24 14 q0-3 3-3 h8 q3 0 3 3" fill="none" stroke="#854d0e" strokeWidth="2.2" />
      <rect x="18" y="14" width="26" height="30" rx="4" fill="url(#wo-case)" />
      <rect x="20" y="16" width="4" height="26" rx="2" fill="#fff" opacity=".28" />
      <path d="M18 27 H44" stroke="#854d0e" strokeWidth="1.2" opacity=".65" />
    </svg>
  )
}

function BookletObject() {
  return (
    <svg className="wo-obj" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="11" y="5" width="27" height="38" rx="3" fill="#151515" />
      <rect x="11" y="5" width="4" height="38" rx="2" fill="#070707" />
      <circle cx="26.5" cy="21" r="6.5" fill="none" stroke="#facc15" strokeWidth="1.6" />
      <path d="M23 21 l2.5 2.5 L30 18.5" fill="none" stroke="#facc15" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 33 H34 M21 37 H32" stroke="#facc15" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

const SHOTS = {
  assurance: {
    src: "/images/seller-account-health.jpg",
    alt: "Amazon Seller Central Account Health Rating 212",
    title: "Account Health Assurance",
    metric: "Healthy · Rating 212",
  },
  breakdown: {
    src: "/images/seller-health-breakdown.jpg",
    alt: "Amazon Seller Central Account Health Breakdown US 228 and Mexico 200",
    title: "Account Health Breakdown",
    metric: "US 228 · MX 200 · Healthy",
  },
  sales: {
    src: "/images/seller-sales-snapshot.jpg",
    alt: "Amazon Seller Central Sales Snapshot $18,969.64 and 806 units ordered",
    title: "Sales Snapshot & Compare",
    metric: "$18,969.64 · 806 Units",
  },
} satisfies Record<string, ShotInfo>

/** Four Amazon Wholesale workflow scenes displaying clickable Seller Central dashboard proofs. */
function Scenes(onSelectShot: (shot: ShotInfo) => void) {
  return [
    // 0 Approvals: Brand Approval & Account Health Assurance screenshot
    <>
      <Card x={-4} y={6} w={54} h={52} r={-5} z={8} cls="wo-orange wo-c">
        <span className="wo-date">Core Service · 01 &amp; 07</span>
        <Chip lines={["Brand Approval", "& Ungating"]} />
        <Pin>100+ Brands · US &amp; MX</Pin>
        <Stamp kind="port" top="HASNAIN RAZA" date="EST. 2015" sub="WHOLESALE" style={st(2, 62, 50, -8)} />
        <Stamp kind="ring" top="COMPLIANT · VERIFIED ·" date="212" style={st(52, 58, 44, 16)} />
      </Card>
      <Card x={4} y={54} w={30} h={34} r={6} z={14} cls="wo-lilac wo-c">
        <span className="wo-date">Order Defect Rate</span>
        <Chip lines={["0%", "ODR"]} cr={0} />
      </Card>
      <Card x={36} y={24} w={62} h={58} r={3} z={24} cls="wo-shot" front onClick={() => onSelectShot(SHOTS.assurance)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Seller Central Account Health proof */}
        <img
          src={SHOTS.assurance.src}
          alt={SHOTS.assurance.alt}
          draggable={false}
          className="wo-shot-img"
        />
        <span className="wo-shot-zoom">
          <ZoomIn /> View
        </span>
        <div className="wo-shot-bar">
          <strong>{SHOTS.assurance.title}</strong>
          <span>Healthy · 212</span>
        </div>
      </Card>
    </>,
    // 1 Wholesale: Product Hunting, Wholesale FBA & Account Health Breakdown screenshot
    <>
      <Card x={-6} y={10} w={42} h={64} r={-7} z={6} cls="wo-yellow wo-c">
        <span className="wo-date">Core Service · 02 &amp; 03</span>
        <Chip lines={["Wholesale FBA", "& Hunting"]} cr={-3} />
        <Pin>Keepa &amp; Supplier Sourcing</Pin>
        <Stamp kind="arrive" top="KEEPA CHECK" date="ROI 28%+" sub="FBA READY" style={st(-4, 54, 56, 14)} />
        <Stamp kind="tri" top="UNGATED" date="100+" style={st(50, 66, 42, -10)} />
      </Card>
      <Card x={30} y={16} w={66} h={58} r={2} z={18} cls="wo-shot" onClick={() => onSelectShot(SHOTS.breakdown)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Seller Central Account Health Breakdown proof */}
        <img
          src={SHOTS.breakdown.src}
          alt={SHOTS.breakdown.alt}
          draggable={false}
          className="wo-shot-img"
        />
        <span className="wo-shot-zoom">
          <ZoomIn /> View
        </span>
        <div className="wo-shot-bar">
          <strong>{SHOTS.breakdown.title}</strong>
          <span>US 228 · MX 200</span>
        </div>
      </Card>
      <Card x={64} y={62} w={32} h={28} r={-2} z={26} cls="wo-glass wo-tile" front>
        <span className="wo-tile-h">Brands</span>
        <span className="wo-tile-b">
          <span className="wo-num">
            <span className="wo-big">100+</span>
            <span className="wo-unit">worked with</span>
          </span>
          <CaseObject />
        </span>
      </Card>
      <Card x={28} y={64} w={33} h={28} r={3} z={28} cls="wo-glass wo-tile" front>
        <span className="wo-tile-h">Partners</span>
        <span className="wo-tile-b">
          <BookletObject />
          <span className="wo-num" style={{ alignItems: "flex-end" }}>
            <span className="wo-big">20+</span>
            <span className="wo-unit">exclusive</span>
          </span>
        </span>
      </Card>
    </>,
    // 2 Growth: Sales Snapshot & Compare Sales screenshot + metrics
    <>
      <Card x={-7} y={8} w={48} h={54} r={-6} z={8} cls="wo-orange wo-c">
        <span className="wo-date">Core Service · 05 &amp; 06</span>
        <Chip lines={["PPC & Listing", "Optimization"]} cr={-7} />
        <Pin>ACOS · ROAS · Conversion</Pin>
        <Stamp kind="arrive" top="SALES SNAPSHOT" date="806 UNITS" sub="744 ITEMS" style={st(-4, 58, 54, -12)} />
      </Card>
      <Card x={32} y={14} w={66} h={58} r={2} z={20} cls="wo-shot" front onClick={() => onSelectShot(SHOTS.sales)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Seller Central Sales Snapshot proof */}
        <img
          src={SHOTS.sales.src}
          alt={SHOTS.sales.alt}
          draggable={false}
          className="wo-shot-img"
        />
        <span className="wo-shot-zoom">
          <ZoomIn /> View
        </span>
        <div className="wo-shot-bar">
          <strong>{SHOTS.sales.title}</strong>
          <span>$18,969.64</span>
        </div>
      </Card>
      <Card x={10} y={56} w={42} h={36} r={-3} z={26} cls="wo-glass wo-total" front>
        <Chip lines={["$18,969"]} />
        <span className="wo-cost">ordered product sales</span>
        <span className="wo-cols">
          <span>
            <b>806</b>
            <small>Units ordered</small>
          </span>
          <span style={{ alignItems: "flex-end", textAlign: "right" }}>
            <b>$25.50</b>
            <small>Avg. item sale</small>
          </span>
        </span>
      </Card>
    </>,
    // 3 Scale: Account Management & Verified Dashboards together
    <>
      <Card x={-4} y={6} w={54} h={84} r={-3} z={6} cls="wo-pale wo-soft wo-plan">
        <span className="wo-day">Core Service · 04</span>
        <Chip lines={["Account Mgmt"]} />
        <span className="wo-item">
          <span className="wo-time">Daily</span>
          <i />
          <span className="wo-ev-t">Seller Central Ops</span>
          <span className="wo-tags">
            <span className="wo-via">
              <Glyph kind="doc" /> Health 228
            </span>
            <span className="wo-pill">50+ Stores</span>
          </span>
        </span>
        <span className="wo-item">
          <span className="wo-time">Weekly</span>
          <i />
          <span className="wo-ev-t">Inventory &amp; PPC</span>
          <span className="wo-tags">
            <span className="wo-outline is-dark">
              <Glyph kind="video" /> ACOS / ROAS
            </span>
          </span>
        </span>
      </Card>
      <Card x={44} y={6} w={54} h={42} r={2} z={22} cls="wo-shot" front onClick={() => onSelectShot(SHOTS.breakdown)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Seller Central Account Health Breakdown proof */}
        <img
          src={SHOTS.breakdown.src}
          alt={SHOTS.breakdown.alt}
          draggable={false}
          className="wo-shot-img"
        />
        <span className="wo-shot-zoom">
          <ZoomIn /> View
        </span>
        <div className="wo-shot-bar">
          <strong>Store Health</strong>
          <span>US 228 · MX 200</span>
        </div>
      </Card>
      <Card x={46} y={50} w={52} h={42} r={-2} z={28} cls="wo-shot" front onClick={() => onSelectShot(SHOTS.sales)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Seller Central Sales Snapshot proof */}
        <img
          src={SHOTS.sales.src}
          alt={SHOTS.sales.alt}
          draggable={false}
          className="wo-shot-img"
        />
        <span className="wo-shot-zoom">
          <ZoomIn /> View
        </span>
        <div className="wo-shot-bar">
          <strong>Marketplace Growth</strong>
          <span>$18,969.64</span>
        </div>
      </Card>
      <Card x={6} y={64} w={30} h={30} r={4} z={32} cls="wo-paper" front>
        <svg className="wo-qr" viewBox="-1 -1 23 23" aria-hidden="true">
          <path d={QR} fill="#151515" fillRule="evenodd" />
        </svg>
        <span className="wo-caps wo-qrcap">FBA Ready</span>
      </Card>
    </>,
  ]
}

export default function WaypointOnboarding({
  steps = DEFAULT_STEPS,
  brand = "Hasnain Raza · Wholesale FBA",
  finishHref = DEFAULT_FINISH_HREF,
  height = "clamp(640px, 94svh, 800px)",
  className,
  style,
}: WaypointOnboardingProps) {
  const count = steps.length
  const [step, setStep] = useState(0)
  const [inView, setInView] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [lightboxShot, setLightboxShot] = useState<ShotInfo | null>(null)
  const root = useRef(null as HTMLElement | null)
  const stage = useRef(null as HTMLDivElement | null)
  const probe = useRef(null as HTMLDivElement | null)
  const nextBtn = useRef(null as HTMLButtonElement | null)
  const finish = useRef(null as HTMLAnchorElement | null)
  const sceneEls = useRef([] as (HTMLDivElement | null)[])
  const segEls = useRef([] as (HTMLSpanElement | null)[])
  const draggedRecently = useRef(false)
  const sim = useRef({ p: 0.14, v: 0, q: 0.2, w: 0, t: 0, mx: 0, my: 0, tx: 0, ty: 0, raf: 0, last: 0, reduce: false })
  const drag = useRef({ id: -1, x0: 0, y0: 0, p0: 0, start: 0, live: false, hist: [] as [number, number][] })

  useEffect(() => {
    if (!lightboxShot) return
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxShot(null)
    }
    window.addEventListener("keydown", onEsc)
    return () => window.removeEventListener("keydown", onEsc)
  }, [lightboxShot])

  const apply = () => {
    const s = sim.current
    sceneEls.current.forEach((el, i) => {
      if (!el) return
      el.style.setProperty("--o", (i - s.p).toFixed(4))
      el.style.setProperty("--a", Math.abs(i - s.p).toFixed(4))
      el.style.setProperty("--o2", (i - s.q).toFixed(4))
      el.style.setProperty("--a2", Math.abs(i - s.q).toFixed(4))
      el.style.zIndex = String(40 - Math.round(Math.abs(i - s.p) * 10))
    })
    segEls.current.forEach((el, i) => {
      if (el) el.style.setProperty("--f", Math.max(0, Math.min(1, s.p - i + 1)).toFixed(3))
    })
    const stEl = stage.current
    if (stEl) {
      stEl.style.setProperty("--mx", s.mx.toFixed(3))
      stEl.style.setProperty("--my", s.my.toFixed(3))
    }
  }

  const frame = (now: number) => {
    const s = sim.current
    const dt = Math.min(0.05, Math.max(0, (now - s.last) / 1000))
    s.last = now
    if (!drag.current.live) [s.p, s.v] = springStep(s.p, s.v, s.t, OMEGA, dt)
    ;[s.q, s.w] = springStep(s.q, s.w, s.p, FRONT_OMEGA, dt)
    const e = 1 - Math.exp(-dt / 0.35)
    s.mx += (s.tx - s.mx) * e
    s.my += (s.ty - s.my) * e
    apply()
    const settled =
      !drag.current.live &&
      Math.abs(s.p - s.t) < 0.0004 &&
      Math.abs(s.v) < 0.002 &&
      Math.abs(s.q - s.p) < 0.0004 &&
      Math.abs(s.w) < 0.002 &&
      Math.abs(s.tx - s.mx) < 0.002 &&
      Math.abs(s.ty - s.my) < 0.002
    if (settled) {
      s.p = s.q = s.t
      s.v = s.w = 0
      s.mx = s.tx
      s.my = s.ty
      apply()
      s.raf = 0
      return
    }
    s.raf = requestAnimationFrame(frame)
  }

  const kick = () => {
    const s = sim.current
    if (s.reduce) {
      s.p = s.q = s.t
      s.v = s.w = 0
      apply()
      return
    }
    if (!s.raf) {
      s.last = performance.now()
      s.raf = requestAnimationFrame(frame)
    }
  }

  const goTo = (i: number) => {
    const n = Math.max(0, Math.min(count - 1, i))
    sim.current.t = n
    setStep(n)
    kick()
  }

  useEffect(() => {
    const s = sim.current
    s.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    apply()
    const el = root.current
    const start = () => {
      setInView(true)
      kick()
    }
    if (!el || typeof IntersectionObserver === "undefined" || s.reduce) {
      start()
      return () => cancelAnimationFrame(s.raf)
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect()
          start()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(s.raf)
      s.raf = 0
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const a = document.activeElement
    if (step === count - 1 && a === nextBtn.current) finish.current?.focus({ preventScroll: true })
    if (step < count - 1 && a === finish.current) nextBtn.current?.focus({ preventScroll: true })
  }, [step, count])

  const onKey = (e: RKeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName
    if (tag === "INPUT" || tag === "TEXTAREA") return
    let n = -1
    if (e.key === "ArrowRight") n = step + 1
    else if (e.key === "ArrowLeft") n = step - 1
    else if (e.key === "Home") n = 0
    else if (e.key === "End") n = count - 1
    else return
    e.preventDefault()
    goTo(n)
  }

  const spacing = () => probe.current?.offsetWidth || 300

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    draggedRecently.current = false
    const d = drag.current
    d.id = e.pointerId
    d.x0 = e.clientX
    d.y0 = e.clientY
    d.p0 = sim.current.p
    d.start = step
    d.live = false
    d.hist = [[performance.now(), sim.current.p]]
  }

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const s = sim.current
    if (d.id === e.pointerId) {
      const dx = e.clientX - d.x0
      const dy = e.clientY - d.y0
      if (!d.live) {
        if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.35) {
          if (Math.abs(dy) > 10) d.id = -1
          return
        }
        d.live = true
        draggedRecently.current = true
        setDragging(true)
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          /* synthetic pointers cannot be captured */
        }
      }
      s.p = rubber(d.p0 - dx / spacing(), count)
      s.v = 0
      const now = performance.now()
      d.hist.push([now, s.p])
      while (d.hist.length > 2 && now - d.hist[0][0] > 120) d.hist.shift()
      kick()
      return
    }
    if (e.pointerType !== "mouse" || s.reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    s.tx = ((e.clientX - r.left) / r.width - 0.5) * 2
    s.ty = ((e.clientY - r.top) / r.height - 0.5) * 2
    kick()
  }

  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (d.id !== e.pointerId) return
    d.id = -1
    if (!d.live) return
    d.live = false
    setDragging(false)
    const s = sim.current
    const h = d.hist
    const a = h[0]
    const b = h[h.length - 1]
    const vel = b[0] > a[0] ? ((b[1] - a[1]) / (b[0] - a[0])) * 1000 : 0
    s.v = Math.max(-6, Math.min(6, vel))
    goTo(snapTarget(d.start, s.p, vel, count))
  }

  const onLeave = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    sim.current.tx = 0
    sim.current.ty = 0
    kick()
  }

  const last = step === count - 1
  const cur = steps[step]
  const scenes = Scenes(setLightboxShot)
  const externalFinish = finishHref.startsWith("http")

  return (
    <section
      ref={root}
      id="services"
      className={["wo-root border-t border-white/10", inView ? "is-in" : "", className || ""].filter(Boolean).join(" ")}
      style={
        {
          height,
          "--color-background": "#070707",
          "--color-foreground": "#f5f5f0",
          "--color-muted-foreground": "#a3a39a",
          "--color-border": "rgba(255,255,255,.14)",
          "--color-primary": "#facc15",
          background: "var(--color-background)",
          color: "var(--color-foreground)",
          ...style,
        } as CSSProperties
      }
      aria-roledescription="onboarding"
      aria-label={brand + " workflow"}
      onKeyDown={onKey}
    >
      <style>{CSS}</style>

      <div className="wo-frame">
        <div className="wo-head">
          <span className="wo-dot" />
          <span>{brand}</span>
          <span className="wo-rule" />
          <span className="wo-count" aria-hidden="true">
            {String(step + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>

        <div className="wo-copy">
          <div className="wo-stack" aria-hidden="true">
            {steps.map((s, i) => (
              <h2 key={i} className={"wo-t wo-h " + copyState(i, step)}>
                {s.title}
              </h2>
            ))}
          </div>
          <div className="wo-stack" aria-hidden="true">
            {steps.map((s, i) => (
              <p key={i} className={"wo-t wo-b " + copyState(i, step)}>
                {s.body}
              </p>
            ))}
          </div>
          <div className="wo-sr" aria-live="polite">
            <h2>
              Step {step + 1} of {count}: {cur.title}
            </h2>
            <p>{cur.body}</p>
          </div>
        </div>

        <div
          ref={stage}
          className={"wo-stage" + (dragging ? " is-drag" : "")}
          tabIndex={0}
          role="group"
          aria-label={"Preview of step " + (step + 1) + ". Drag, swipe or use the arrow keys to move between steps."}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={onLeave}
          onClickCapture={(e) => {
            if (draggedRecently.current) {
              e.stopPropagation()
              e.preventDefault()
              draggedRecently.current = false
            }
          }}
        >
          <div ref={probe} className="wo-probe" />
          {scenes.slice(0, count).map((sc, i) => (
            <div
              key={i}
              ref={(el) => {
                sceneEls.current[i] = el
              }}
              className="wo-scene"
              data-i={i}
              aria-hidden={i !== step ? true : undefined}
            >
              {sc}
            </div>
          ))}
        </div>

        <div className="wo-foot">
          <ol className="wo-rail">
            {steps.map((s, i) => (
              <li key={i}>
                <button type="button" className="wo-seg" aria-current={i === step ? "step" : undefined} onClick={() => goTo(i)}>
                  <span>
                    <span
                      ref={(el) => {
                        segEls.current[i] = el
                      }}
                    />
                  </span>
                  <span>{s.rail}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="wo-ctas">
            <button type="button" className="wo-back" onClick={() => goTo(step - 1)} disabled={step === 0} aria-label="Previous step">
              <Arrow back />
            </button>
            <div className="wo-go">
              <button
                ref={nextBtn}
                type="button"
                className={"wo-btn wo-main" + (last ? " is-off" : "")}
                onClick={() => goTo(step + 1)}
                tabIndex={last ? -1 : 0}
                aria-hidden={last ? true : undefined}
              >
                {steps.slice(0, count - 1).map((s, i) => (
                  <span key={i} className={"wo-t " + copyState(i, step)} aria-hidden={i === step ? undefined : true}>
                    {s.cta}
                  </span>
                ))}
              </button>
              {externalFinish ? (
                <a
                  ref={finish}
                  className={"wo-btn wo-link" + (last ? "" : " is-off")}
                  href={finishHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={last ? 0 : -1}
                  aria-hidden={last ? undefined : true}
                >
                  <span className={"wo-t " + (last ? "is-on" : "is-next")}>
                    {steps[count - 1].cta} <Arrow />
                  </span>
                </a>
              ) : (
                <Link
                  ref={finish}
                  className={"wo-btn wo-link" + (last ? "" : " is-off")}
                  href={finishHref}
                  tabIndex={last ? 0 : -1}
                  aria-hidden={last ? undefined : true}
                >
                  <span className={"wo-t " + (last ? "is-on" : "is-next")}>
                    {steps[count - 1].cta} <Arrow />
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.title}
          onClick={() => setLightboxShot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[#facc15]/40 bg-[#121212] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-mono text-[11px] text-[#facc15] uppercase">
                  {lightboxShot.metric}
                </p>
                <p className="text-sm font-semibold text-[#f5f5f0]">
                  {lightboxShot.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxShot(null)}
                aria-label="Close image preview"
                className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f5f5f0] transition-colors hover:bg-[#facc15] hover:text-[#070707]"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-[#070707] p-2 sm:p-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- Full-resolution Seller Central screenshot */}
              <img
                src={lightboxShot.src}
                alt={lightboxShot.alt}
                className="mx-auto h-auto w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Portrait", href: "/#portrait" },
  { label: "About", href: "/#about" },
  { label: "Track Record", href: "/#track-record" },
  { label: "Services", href: "/#services" },
  { label: "Videos", href: "/#videos" },
  { label: "Contact Us", href: "/contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [arrived, setArrived] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const onArrive = (e: Event) => {
      const detail = (e as CustomEvent<{ arrived: boolean }>).detail;
      setArrived(Boolean(detail?.arrived));
    };
    const onScroll = () => {
      const about = document.getElementById("about");
      if (about) {
        setPastHero(about.getBoundingClientRect().top <= window.innerHeight * 0.9);
      }
    };
    onScroll();
    window.addEventListener("portfolio:portal-arrive", onArrive);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("portfolio:portal-arrive", onArrive);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  const visible = !isHome || arrived || pastHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        visible
          ? "translate-y-0 opacity-100"
          : "-translate-y-3 opacity-0 pointer-events-none"
      }`}
    >
      <div className="mx-auto max-w-7xl px-3 py-3 sm:px-8">
        <nav
          aria-label="Primary navigation"
          className="flex w-full items-center justify-between rounded-full border border-white/12 bg-[#0c0c0c]/90 px-4 py-2 text-[#f5f5f0] backdrop-blur-md sm:px-6"
        >
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold tracking-[-0.02em] text-[#f5f5f0] transition-opacity hover:opacity-85"
          >
            <span className="size-2 rounded-full bg-[#facc15]" />
            Hasnain Raza
          </Link>

          <div className="hidden items-center gap-5 lg:gap-6 md:flex">
            {navLinks.map((item) => {
              const active = item.href === "/contact" && pathname === "/contact";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-medium tracking-wide uppercase transition-colors hover:text-[#facc15] ${
                    active ? "text-[#facc15]" : "text-[#f5f5f0]/75"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-3.5 py-1.5 text-xs font-semibold text-[#070707] transition-all hover:bg-[#fde047] active:scale-[0.98] sm:px-4"
            >
              Let&apos;s Connect
              <ArrowUpRight className="size-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-[#161616] text-[#f5f5f0] transition-colors hover:border-[#facc15] hover:text-[#facc15] md:hidden"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-white/12 bg-[#0c0c0c]/95 p-3 text-[#f5f5f0] shadow-2xl backdrop-blur-md md:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-xs font-medium tracking-wide text-[#f5f5f0]/85 uppercase transition-colors hover:bg-[#facc15]/12 hover:text-[#facc15]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import pspeLogo from "@/assets/pspe-logo.webp";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-neutral-800"
          : "bg-black border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label="PSPE Construction Solutions LLC, home">
          <Image
            src={pspeLogo}
            alt="PSPE Construction Solutions LLC"
            className="h-11 w-auto object-contain sm:h-14"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-3 lg:flex xl:gap-5">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative whitespace-nowrap py-1 text-sm font-medium uppercase tracking-wide transition-colors ${
                  active ? "text-white" : "text-neutral-300 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 h-0.5 bg-amber-500 transition-all duration-300 ${
                    active ? "left-0 w-full" : "left-1/2 w-0 group-hover:left-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="whitespace-nowrap text-sm font-semibold text-neutral-200 hover:text-white"
          >
            {SITE.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-md bg-amber-500 px-3 py-2 text-sm xl:px-4 font-semibold uppercase tracking-wide text-neutral-950 hover:bg-amber-400 transition-colors"
          >
            Request a Quote
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6l-12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-neutral-800 bg-black px-4 py-4">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 text-sm font-medium uppercase tracking-wide ${
                      active ? "text-amber-400" : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    {active && <span className="h-1 w-1 rounded-full bg-amber-500" />}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "./Brand";
import type { Dictionary, Locale } from "@/lib/i18n";

function swapLocale(pathname: string, to: Locale) {
  const parts = pathname.split("/");
  parts[1] = to;
  return parts.join("/") || `/${to}`;
}

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary["nav"] }) {
  const pathname = usePathname() ?? `/${lang}`;
  const isHome = pathname === `/${lang}`;
  const [open, setOpen] = useState(false);

  // Lock page scrolling while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: `/${lang}/projects`, label: dict.projects },
    { href: `/${lang}#services`, label: dict.services },
    { href: `/${lang}#about`, label: dict.about },
    { href: `/${lang}#contact`, label: dict.contact },
  ];
  const other: Locale = lang === "en" ? "id" : "en";

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="wrap flex h-20 items-center justify-between md:h-26">
        <Brand href={`/${lang}`} />

        <nav aria-label="Main" className="hidden items-center gap-10 text-[15px] font-medium lg:flex">
          {/* Inverts against the black-to-white background, like light on the logo */}
          <div className="flex items-center gap-10 text-white mix-blend-difference">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:underline underline-offset-8">
                {l.label}
              </Link>
            ))}
            <Link href={swapLocale(pathname, other)} hrefLang={other} aria-label={dict.language}>
              <span className="font-semibold">{lang.toUpperCase()}</span>
              <span className="opacity-50"> / {other.toUpperCase()}</span>
            </Link>
          </div>
          <Link href={`/${lang}#contact`} className={`btn h-11 px-5 text-[15px] ${isHome ? "btn-dark" : "btn-light"}`}>
            {dict.cta}
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-10 items-center border border-white px-4 text-sm text-white lg:hidden"
        >
          {dict.menu}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" className="fixed inset-0 z-40 flex flex-col bg-black text-white lg:hidden">
          <div className="wrap flex h-20 items-center justify-between">
            <Brand href={`/${lang}`} onClick={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 items-center border border-white px-4 text-sm"
            >
              {dict.close}
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap mt-10 flex flex-col gap-2">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="display py-3 text-4xl">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="wrap mt-auto flex flex-col gap-6 pb-10">
            <Link
              href={swapLocale(pathname, other)}
              hrefLang={other}
              onClick={() => setOpen(false)}
              className="text-[15px] text-faint"
            >
              {dict.language}: <span className="font-semibold text-white">{lang.toUpperCase()}</span> / {other.toUpperCase()}
            </Link>
            <Link href={`/${lang}#contact`} onClick={() => setOpen(false)} className="btn btn-light w-full">
              {dict.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

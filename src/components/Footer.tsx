import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-[#1d1d1d] bg-black pt-24 pb-10 text-white">
      <div className="wrap">
        <p data-reveal className="display text-[12.5vw] leading-[0.95] tracking-[-0.04em] lg:text-[clamp(48px,9.2vw,136px)] lg:whitespace-nowrap">
          {site.name}
        </p>
        <div className="mt-16 flex flex-col gap-5 border-t border-rule pt-7 text-sm text-[#8d8c87] lg:flex-row lg:items-center lg:justify-between">
          <span>
            {site.legalName}, {dict.footer.tagline}
          </span>
          <nav aria-label="Footer" className="flex flex-wrap gap-7 text-white">
            <Link href={`/${lang}/projects`}>{dict.nav.projects}</Link>
            <Link href={`/${lang}#services`}>{dict.nav.services}</Link>
            <Link href={`/${lang}#about`}>{dict.nav.about}</Link>
            <Link href={`/${lang}#contact`}>{dict.nav.contact}</Link>
          </nav>
          <span>
            © {site.copyrightYear} {site.legalName}. {dict.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}

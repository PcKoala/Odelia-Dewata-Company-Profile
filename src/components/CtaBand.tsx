import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";

export function CtaBand({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 data-reveal className="display max-w-[14ch] text-[36px] lg:text-[56px]">
            {dict.projects.ctaTitle}
          </h2>
          <p data-reveal className="mt-5 max-w-[44ch] text-muted">
            {dict.projects.ctaText}
          </p>
        </div>
        <div data-reveal className="flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink(dict.contact.form.greeting)} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            {dict.contact.whatsapp}
          </a>
          <Link href={`/${lang}#contact`} className="btn">
            {dict.nav.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { photo, whatsappLink } from "@/lib/site";

// The logo's curved form, reused as a window onto a project photo.
const FORM =
  "M78 9C89 9 95 22 94 38C93 54 91 66 88 76C76 72 62 76 52 88C44 98 42 110 44 120C36 123 26 120 22 110C17 96 18 72 28 56C36 42 46 36 54 30C62 24 70 9 78 9Z";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary["hero"] }) {
  return (
    <section className="sweep relative overflow-hidden text-white lg:min-h-[940px]">
      <div className="wrap grid gap-10 pt-28 lg:grid-cols-[1fr_560px] lg:pt-36">
        <div>
          <h1 data-reveal className="display max-w-[10.5ch] text-[44px] lg:text-[80px]">
            {dict.title}
          </h1>
          <p data-reveal className="mt-6 max-w-[34ch] text-[17px] text-[#d6d6d6] lg:mt-10 lg:text-[19px]">
            {dict.sub}
          </p>
          <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-11">
            <Link href={`/${lang}/projects`} className="btn btn-light">
              {dict.primary}
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              {dict.whatsapp}
            </a>
          </div>
        </div>

        <figure data-reveal className="lg:-mt-10">
          <svg viewBox="14 4 86 122" role="img" aria-label={dict.imageAlt} className="block h-auto w-full">
            <defs>
              <clipPath id="hero-form">
                <path d={FORM} />
              </clipPath>
              <filter id="hero-gray">
                <feColorMatrix type="saturate" values="0" />
                <feComponentTransfer>
                  <feFuncR type="linear" slope="1.1" intercept="-.04" />
                  <feFuncG type="linear" slope="1.1" intercept="-.04" />
                  <feFuncB type="linear" slope="1.1" intercept="-.04" />
                </feComponentTransfer>
              </filter>
              <linearGradient id="hero-sheen" gradientUnits="userSpaceOnUse" x1="19" y1="54" x2="63" y2="74">
                <stop offset="0" stopColor="#000" stopOpacity=".35" />
                <stop offset=".36" stopColor="#fff" stopOpacity=".22" />
                <stop offset=".75" stopColor="#000" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g clipPath="url(#hero-form)">
              <image
                href={photo("1613490493576-7fde63acd811", 1400)}
                x="-6"
                y="6"
                width="120"
                height="120"
                preserveAspectRatio="xMidYMid slice"
                filter="url(#hero-gray)"
              />
              <rect width="100" height="128" fill="url(#hero-sheen)" />
            </g>
            <ellipse cx="70" cy="106" rx="6.5" ry="16" transform="rotate(32 70 106)" fill="#000" />
          </svg>
          <figcaption className="flex justify-between pb-7 text-sm text-black lg:pr-5 lg:pb-0">
            <span>Villa Umalas, Canggu</span>
            <span className="text-muted">2025</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

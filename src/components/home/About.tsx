import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import { photo } from "@/lib/site";

export function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" className="scroll-mt-10 py-22 lg:pt-[150px] lg:pb-[140px]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
        <div>
          <p data-reveal className="mb-7 text-[15px] text-muted">
            {dict.kicker}
          </p>
          <p
            data-reveal
            className="font-display text-[26px] leading-[1.25] font-medium tracking-[-0.02em] lg:text-[36px]"
          >
            {dict.statement}
          </p>
          <dl data-reveal className="mt-10 grid gap-5 sm:grid-cols-3 sm:gap-12 lg:mt-16">
            {dict.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 text-lg font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal className="bw relative aspect-[4/5] overflow-hidden">
          <Image
            src={photo("1503387762-592deb58ef4e", 1200)}
            alt={dict.imageAlt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="origin-[38%_95%] scale-[1.6] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

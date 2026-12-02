import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import { photo } from "@/lib/site";
import { SectionHead } from "../SectionHead";

const images = [photo("1541888946425-d81bb19240f5", 1400), photo("1600607687939-ce8a6c25118c", 1400)];

export function Services({ dict }: { dict: Dictionary["services"] }) {
  return (
    <section id="services" className="scroll-mt-10 bg-black py-22 text-white lg:pt-[140px] lg:pb-[150px]">
      <div className="wrap">
        <SectionHead title={dict.title} intro={dict.intro} tone="dark" />
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-8">
          {dict.items.map((item, i) => (
            <article key={item.title} data-reveal>
              <div className="bw relative aspect-[5/4] overflow-hidden">
                <Image src={images[i]} alt={item.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <h3 className="display mt-8 text-[28px] tracking-[-0.03em] lg:text-[34px]">{item.title}</h3>
              <p className="mt-3 max-w-[40ch] text-faint">{item.text}</p>
              <ul className="mt-8 border-t border-rule sm:columns-2 sm:gap-8">
                {item.list.map((li) => (
                  <li key={li} className="break-inside-avoid border-b border-rule py-3.5">
                    {li}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Dictionary } from "@/lib/i18n";
import { SectionHead } from "../SectionHead";

export function Process({ dict }: { dict: Dictionary["process"] }) {
  return (
    <section className="bg-mist py-22 lg:py-[140px]">
      <div className="wrap">
        <SectionHead title={dict.title} intro={dict.intro} />
        <ol className="grid border-t border-black lg:grid-cols-4">
          {dict.steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              className="border-b border-line py-7 lg:border-b-0 lg:pt-9 lg:pr-8 lg:pb-0 lg:[&+&]:border-l lg:[&+&]:pl-8"
            >
              <span aria-hidden className="display block text-[56px] tracking-[-0.04em] lg:text-[80px]">
                {i + 1}
              </span>
              <h3 className="mt-7 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2.5 text-base text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

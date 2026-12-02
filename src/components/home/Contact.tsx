import type { Dictionary } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";
import { ContactForm } from "../ContactForm";

export function Contact({ dict }: { dict: Dictionary["contact"] }) {
  const details = [
    { label: dict.office, value: site.address },
    { label: dict.hours, value: dict.hoursValue },
    { label: dict.email, value: site.email, href: `mailto:${site.email}` },
    { label: dict.whatsappLabel, value: site.phoneDisplay, href: whatsappLink() },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-10 bg-[linear-gradient(298deg,#000_0%,#000_46%,#2a2a2a_100%)] py-22 text-white lg:py-[150px]"
    >
      <div className="wrap grid items-start gap-14 lg:grid-cols-[1fr_540px] lg:gap-24">
        <div>
          <h2 data-reveal className="display max-w-[10ch] text-[44px] lg:text-[72px]">
            {dict.title}
          </h2>
          <p data-reveal className="mt-8 max-w-[36ch] text-lg text-faint">
            {dict.sub}
          </p>
          <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              {dict.whatsapp}
            </a>
            <a href={`tel:+${site.whatsapp}`} className="btn btn-ghost-light">
              {dict.call}
            </a>
          </div>
          <dl data-reveal className="mt-16 grid gap-x-10 gap-y-7 border-t border-rule pt-10 sm:grid-cols-2 lg:mt-18">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="text-sm text-[#8d8c87]">{d.label}</dt>
                <dd className="mt-1">
                  {d.href ? (
                    <a href={d.href} className="hover:underline underline-offset-4">
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm dict={dict.form} />
      </div>
    </section>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SectionHead } from "@/components/SectionHead";
import { projectCards } from "@/lib/cards";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} dict={dict.hero} />
      <About dict={dict.about} />
      <Services dict={dict.services} />

      <section id="projects" className="scroll-mt-10 py-22 lg:pt-[150px] lg:pb-[140px]">
        <div className="wrap">
          <SectionHead title={dict.projects.title} intro={dict.projects.intro} />
          <ProjectGrid projects={projectCards().slice(0, 5)} lang={lang} dict={dict.projects} />
          <div data-reveal className="mt-14 flex justify-center lg:mt-22">
            <Link href={`/${lang}/projects`} className="btn btn-dark">
              {dict.projects.seeAll}
            </Link>
          </div>
        </div>
      </section>

      <Process dict={dict.process} />
      <Contact dict={dict.contact} />
    </>
  );
}

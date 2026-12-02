import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projectCards } from "@/lib/cards";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return { title: dict.projects.pageTitle, description: dict.projects.intro };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <PageIntro title={dict.projects.pageTitle} intro={dict.projects.intro} />
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <ProjectGrid projects={projectCards()} lang={lang} dict={dict.projects} />
        </div>
      </section>
      <CtaBand lang={lang} dict={dict} />
    </>
  );
}

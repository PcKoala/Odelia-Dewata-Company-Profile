import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { getProject, projects } from "@/lib/projects";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) return {};
  return { title: project.name, description: project.summary[lang], openGraph: { images: [project.cover] } };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const dict = getDictionary(lang);
  const t = dict.projects;
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <PageIntro title={project.name}>
        <Link href={`/${lang}/projects`} className="mb-8 inline-block text-[15px] text-faint hover:text-white">
          ← {t.back}
        </Link>
      </PageIntro>

      <section className="bg-black pb-16 text-white lg:pb-24">
        <div className="wrap">
          <dl data-reveal className="grid gap-5 border-t border-rule pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-[#8d8c87]">{t.details.type}</dt>
              <dd className="mt-1 text-lg">{t.types[project.type]}</dd>
            </div>
            <div>
              <dt className="text-sm text-[#8d8c87]">{t.details.location}</dt>
              <dd className="mt-1 text-lg">{project.location}, Bali</dd>
            </div>
            <div>
              <dt className="text-sm text-[#8d8c87]">{t.details.year}</dt>
              <dd className="mt-1 text-lg">{project.year}</dd>
            </div>
          </dl>
          <div data-reveal className="bw relative mt-12 aspect-[16/10] overflow-hidden lg:mt-16">
            <Image src={project.cover} alt={project.name} fill priority sizes="(min-width: 1320px) 1208px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <p data-reveal className="font-display text-[24px] leading-[1.3] font-medium tracking-[-0.02em] lg:text-[34px]">
            {project.summary[lang]}
          </p>
          <div data-reveal>
            <h2 className="text-[15px] text-muted">{t.scope}</h2>
            <ul className="mt-4 border-t border-line">
              {project.scope[lang].map((s) => (
                <li key={s} className="border-b border-line py-3.5">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="wrap mt-16 grid gap-6 sm:grid-cols-2 lg:mt-24 lg:gap-8">
          {project.gallery.map((src, i) => (
            <div key={src} data-reveal className={`bw relative overflow-hidden ${i === 0 ? "aspect-[4/5]" : "aspect-[4/5] sm:mt-24"}`}>
              <Image src={src} alt={`${project.name}, ${i + 2}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="wrap">
          <h2 data-reveal className="display mb-10 text-[32px] lg:text-[48px]">
            {t.more}
          </h2>
          <div className="grid gap-12 sm:grid-cols-2 lg:gap-8">
            {others.map((p) => (
              <Link key={p.slug} href={`/${lang}/projects/${p.slug}`} data-reveal className="group block">
                <div className="bw relative aspect-[7/5] overflow-hidden">
                  <Image src={p.cover} alt={p.name} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover group-hover:scale-[1.03]" />
                </div>
                <div className="mt-4 flex flex-col gap-0.5">
                  <h3 className="display text-[22px] tracking-[-0.025em]">{p.name}</h3>
                  <span className="text-sm text-muted">
                    {t.types[p.type]}, {p.location}, {p.year}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} dict={dict} />
    </>
  );
}

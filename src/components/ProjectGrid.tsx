"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { matchesFilter, type Project } from "@/lib/projects";

type Filter = "all" | "construction" | "interior";
export type ProjectCard = Pick<Project, "slug" | "name" | "type" | "location" | "year" | "cover">;

function Card({ p, lang, dict, shape }: { p: ProjectCard; lang: Locale; dict: Dictionary["projects"]; shape: "wide" | "square" | "banner" }) {
  const ratio = shape === "square" ? "aspect-square" : shape === "banner" ? "aspect-[2/1]" : "aspect-[7/5]";
  return (
    <Link href={`/${lang}/projects/${p.slug}`} data-reveal className="group block">
      <div className={`bw relative overflow-hidden ${ratio}`}>
        <Image
          src={p.cover}
          alt={p.name}
          fill
          sizes={shape === "square" ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 60vw, 100vw"}
          className="object-cover group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex flex-col gap-0.5 sm:mt-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-5">
        <h3 className="display text-[22px] tracking-[-0.025em]">{p.name}</h3>
        <span className="text-sm text-muted sm:text-right">
          {dict.types[p.type]}, {p.location}, {p.year}
        </span>
      </div>
    </Link>
  );
}

export function ProjectGrid({
  projects,
  lang,
  dict,
}: {
  projects: ProjectCard[];
  lang: Locale;
  dict: Dictionary["projects"];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => matchesFilter(p, filter));

  // Staggered two-column layout; an odd last project spans as a wide banner.
  const banner = shown.length >= 3 && shown.length % 2 === 1 ? shown[shown.length - 1] : null;
  const rest = banner ? shown.slice(0, -1) : shown;
  const left = rest.filter((_, i) => i % 2 === 0);
  const right = rest.filter((_, i) => i % 2 === 1);

  return (
    <>
      <div role="group" aria-label={dict.title} data-reveal className="mb-12 flex gap-5 border-b border-line text-base sm:gap-7">
        {(["all", "construction", "interior"] as const).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`-mb-px cursor-pointer pb-4 transition-colors ${
              filter === f ? "border-b-2 border-black text-black" : "text-muted hover:text-black"
            }`}
          >
            {dict.filters[f]}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-muted">{dict.empty}</p>
      ) : (
        <div key={filter}>
          <div className="grid items-start gap-12 lg:grid-cols-[7fr_5fr] lg:gap-10">
            <div className="grid gap-12 lg:gap-20">
              {left.map((p) => (
                <Card key={p.slug} p={p} lang={lang} dict={dict} shape="wide" />
              ))}
            </div>
            <div className="grid gap-12 lg:gap-20 lg:pt-40">
              {right.map((p) => (
                <Card key={p.slug} p={p} lang={lang} dict={dict} shape="square" />
              ))}
            </div>
          </div>
          {banner && (
            <div className="mx-auto mt-12 max-w-[880px] lg:mt-24">
              <Card p={banner} lang={lang} dict={dict} shape="banner" />
            </div>
          )}
        </div>
      )}
    </>
  );
}

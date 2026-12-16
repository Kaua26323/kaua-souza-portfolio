import Image from "next/image";
import type { Metadata } from "next";

import { profile } from "@/data/profile";
import { aboutData } from "@/data/about";
import { projects } from "@/data/projects";
import { Container } from "@/components/layout/container";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a trajetória, filosofia de desenvolvimento e competências técnicas de Kauã Souza, Desenvolvedor Full Stack.",
};

export default function AboutPage() {
  const quickFacts = [
    { label: "ATUAÇÃO", value: "Desenvolvedor Fullstack" },
    {
      label: "PROJETOS DESENVOLVIDOS",
      value: `${projects.length}+ Projetos`,
    },
    { label: "LOCALIZAÇÃO", value: profile.remoteLocation },
  ];

  return (
    <div className="pb-20">
      {/* Hero Section (Figma 51:84) */}
      <section className="pt-16 pb-20 md:pt-20 md:pb-24">
        <Container>
          <SectionEyebrow label={aboutData.hero.eyebrow} />

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <h1 className="font-serif text-5xl leading-[1.04] tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl md:text-[70px]">
                {aboutData.hero.headlineStart}{" "}
                <em className="italic text-[var(--accent-primary)]">
                  {aboutData.hero.headlineAccent}
                </em>
              </h1>

              <p className="mt-8 text-base leading-[1.65] text-[var(--text-secondary)] sm:text-lg md:text-[19px]">
                {aboutData.hero.leadCopy}
              </p>

              {/* Quick Facts Row */}
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-7">
                {quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-t border-[var(--border-subtle)] pt-4"
                  >
                    <p className="meta-label text-[var(--text-tertiary)]">
                      {fact.label}
                    </p>
                    <p className="tabular mt-2 text-[17px] font-medium text-[var(--text-primary)]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[456/626] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <Image
                  src={profile.portraitImage}
                  alt={`Foto de ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 456px"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-4">
                <p className="meta-label text-[var(--text-tertiary)]">
                  {aboutData.hero.portraitCaptionLeft}
                </p>
                <p className="meta-label text-[var(--text-tertiary)]">
                  {aboutData.hero.portraitCaptionRight}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 01 — Story & Philosophy (Figma 58:123) */}
      <section className="border-t border-[var(--border-subtle)] py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Story Header */}
            <div className="lg:col-span-4">
              <p className="meta-label text-[var(--accent-primary)]">
                {aboutData.story.sectionNumber}
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
                {aboutData.story.title}
              </h2>
            </div>

            {/* Story Content */}
            <div className="lg:col-span-8">
              <div className="space-y-5 text-base leading-[1.72] text-[var(--text-secondary)] sm:text-[17px]">
                {aboutData.story.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Editorial Pull Quote */}
              <blockquote className="my-10 border-l-2 border-[var(--accent-primary)] py-1 pl-6 sm:pl-8">
                <p className="font-serif text-2xl leading-[1.3] italic text-[var(--text-primary)] sm:text-3xl">
                  {aboutData.story.quote}
                </p>
              </blockquote>

              {/* Principles Grid (3 Cards) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {aboutData.story.principles.map((principle) => (
                  <div
                    key={principle.number}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                  >
                    <p className="meta-label text-[var(--accent-primary)]">
                      {principle.number}
                    </p>
                    <h3 className="mt-3 text-[15px] font-semibold text-[var(--text-primary)]">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-tertiary)]">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 — Competências (Figma 64:179) */}
      <section className="border-t border-[var(--border-subtle)] py-16 md:py-24">
        <Container>
          <div>
            <p className="meta-label text-[var(--accent-primary)]">
              {aboutData.competencies.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl md:text-6xl">
              {aboutData.competencies.headline}
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {aboutData.competencies.items.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-1 items-start gap-5 py-8 md:grid-cols-12 md:items-center md:gap-8"
              >
                <div className="flex items-baseline gap-5 md:col-span-4">
                  <span className="meta-label text-[var(--accent-primary)]">
                    {item.number}
                  </span>
                  <h3 className="font-serif text-3xl text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-tertiary)] sm:text-[15px] md:col-span-4">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

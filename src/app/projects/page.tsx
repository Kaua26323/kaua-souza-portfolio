import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Container } from "@/components/layout/container";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { ProjectsShowcaseClient } from "@/components/projects/projects-showcase-client";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Conheça os sistemas e aplicações desenvolvidos por Kauã Souza, suas funcionalidades, tecnologias e decisões de engenharia.",
};

export default function ProjectsPage() {
  return (
    <div className="pb-16">
      {/* Header */}
      <section className="pt-16 pb-10 md:pt-20 md:pb-12">
        <Container>
          <SectionEyebrow label="PROJETOS" />

          <h1 className="mt-7 font-serif text-5xl leading-[1.03] tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl md:text-[72px]">
            Projetos{" "}
            <span className="text-[var(--accent-primary)]">desenvolvidos</span>
          </h1>

          <p className="mt-6 max-w-[720px] text-base leading-[1.68] text-[var(--text-secondary)] sm:text-lg">
            Conheça os sistemas e aplicações que desenvolvi, suas
            funcionalidades, tecnologias e decisões de engenharia. Explore os
            detalhes de cada projeto ou acesse diretamente seu código-fonte,
            quando disponível.
          </p>
        </Container>
      </section>

      {/* Filters + Showcase List */}
      <section className="pb-12">
        <Container>
          <ProjectsShowcaseClient projects={projects} />
        </Container>
      </section>

      {/* Open Source Strip */}
      <section className="py-6">
        <Container>
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-7 py-8 sm:px-10 md:flex-row md:items-center">
            <div>
              <p className="meta-label text-[var(--accent-primary)]">
                OPEN SOURCE &amp; EXPERIMENTOS
              </p>
              <h2 className="mt-2 text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
                Além dos projetos apresentados.
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-tertiary)] sm:text-base">
                Explore outros projetos, experimentos e estudos de
                desenvolvimento no meu GitHub.
              </p>
            </div>

            <a
              href={profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[var(--accent-primary)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-purple-tint)] md:self-auto"
            >
              <span>Ver perfil no GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <Container>
        <CtaBanner />
      </Container>
    </div>
  );
}

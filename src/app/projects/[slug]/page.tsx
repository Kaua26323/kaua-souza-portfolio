import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Layers,
  Layout,
  Lock,
  Shield,
  Zap,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { getNextProject, getProjectBySlug, projects } from "@/data/projects";

import type { DecisionIconName } from "@/types/project";

interface ProjectDetailsPageProps {
  params: Promise<{ slug: string }>;
}

const DECISION_ICONS: Record<DecisionIconName, typeof Zap> = {
  zap: Zap,
  shield: Shield,
  layers: Layers,
  database: Database,
  code: Code2,
  layout: Layout,
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Projeto não encontrado" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailsPage({
  params,
}: ProjectDetailsPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const totalFormatted = String(projects.length).padStart(2, "0");
  const nextProject = getNextProject(project.slug);

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-14">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <Link
              href="/projects"
              className="meta-label group inline-flex items-center gap-2 text-[var(--text-tertiary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-primary)] transition-transform duration-200 group-hover:-translate-x-1" />
              <span>VOLTAR PARA PROJETOS</span>
            </Link>

            <p className="meta-label text-[var(--text-tertiary)]">
              {project.order} / {totalFormatted} · {project.badgeLabel} ·{" "}
              {project.year}
            </p>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <h1 className="font-serif text-5xl leading-[1.02] tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl md:text-[74px]">
                {project.title}
              </h1>
              <p className="mt-5 text-base leading-[1.68] text-[var(--text-secondary)] sm:text-lg">
                {project.shortDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-3 text-sm font-medium text-[#f2f1eb] transition-colors hover:bg-[#860de0]"
                >
                  <span>Ver demo ao vivo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              {project.isPrivateRepo || !project.repoUrl ? (
                <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-6 py-3 text-sm font-medium text-[var(--text-tertiary)]">
                  <Lock className="h-4 w-4" />
                  <span>Repositório privado</span>
                </span>
              ) : (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-primary)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-purple-tint)]"
                >
                  <span>Código no GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--accent-primary)]" />
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Hero Cover Showcase */}
      <section className="pb-16 md:pb-24">
        <Container>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0a0a0a]">
            <Image
              src={project.coverImage}
              alt={`Visão geral da interface do projeto ${project.title}`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          <div className="mt-4">
            <p className="meta-label text-[var(--text-tertiary)]">
              {project.coverCaption}
            </p>
          </div>
        </Container>
      </section>

      {/* 01 / Sobre o Projeto & Stack Sidebar */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy + Features */}
            <div className="lg:col-span-7">
              <p className="meta-label text-[var(--accent-primary)]">
                01 / SOBRE O PROJETO
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
                {project.about.headline}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-[1.7] text-[var(--text-secondary)]">
                {project.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12">
                <p className="meta-label text-[var(--text-tertiary)]">
                  FUNCIONALIDADES PRINCIPAIS
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.about.features.map((feature) => (
                    <div
                      key={feature.number}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="meta-label text-[var(--accent-primary)]">
                          {feature.number}
                        </span>
                        <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-tertiary)]">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Stack Sidebar */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-8 lg:sticky lg:top-28">
                <p className="meta-label text-[var(--accent-primary)]">
                  STACK UTILIZADA
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
                  Tecnologias &amp; bibliotecas
                </h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                  {project.about.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <span className="meta-label text-[var(--text-tertiary)]">
                        {spec.label}
                      </span>
                      <span className="text-right font-medium text-[var(--text-primary)]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                  <p className="meta-label text-[var(--text-tertiary)]">
                    ACESSO DIRETO
                  </p>

                  <div className="mt-4 flex flex-col gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-xl border border-[var(--accent-primary)] bg-[var(--bg-purple-tint)]/40 px-4 py-3.5 transition-colors hover:bg-[var(--bg-purple-tint)]"
                      >
                        <p className="meta-label text-[var(--accent-primary)]">
                          DEMO AO VIVO
                        </p>
                        <p className="mt-1 flex items-center justify-between text-sm font-medium text-[var(--text-primary)]">
                          <span className="truncate">
                            {project.liveLabel ?? project.liveUrl}
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </p>
                      </a>
                    )}

                    {project.isPrivateRepo || !project.repoUrl ? (
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 px-4 py-3.5">
                        <p className="meta-label text-[var(--text-tertiary)]">
                          REPOSITÓRIO GITHUB
                        </p>
                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[var(--text-tertiary)]">
                          <Lock className="h-3.5 w-3.5" />
                          <span>Código-fonte privado</span>
                        </p>
                      </div>
                    ) : (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 px-4 py-3.5 transition-colors hover:border-[var(--accent-primary)]/60"
                      >
                        <p className="meta-label text-[var(--text-tertiary)]">
                          REPOSITÓRIO GITHUB
                        </p>
                        <p className="mt-1 flex items-center justify-between text-sm font-medium text-[var(--text-primary)]">
                          <span className="truncate">
                            {project.repoLabel ?? project.repoUrl}
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-tertiary)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]" />
                        </p>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* 02 / Imagens do Projeto */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="meta-label text-[var(--accent-primary)]">
                02 / IMAGENS DO PROJETO
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
                Telas &amp; fluxos principais
              </h2>
            </div>

            <p className="meta-label text-[var(--text-tertiary)]">
              {String(project.gallery.length).padStart(2, "0")} CAPTURAS EM
              DESTAQUE · FLUXOS PRINCIPAIS
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {project.gallery.map((item, idx) => {
              const highlighted = idx !== 1;
              return (
                <div key={item.fig} className="flex flex-col">
                  <div
                    className={cn(
                      "rounded-2xl border p-4",
                      highlighted
                        ? "border-[var(--accent-primary)]/35 bg-[var(--bg-purple-tint)]/45"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)]",
                    )}
                  >
                    {item.image ? (
                      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border-subtle)]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className={cn(
                          "rounded-xl border p-4",
                          highlighted
                            ? "border-[var(--accent-primary)]/50 bg-[var(--bg-primary)]/85"
                            : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/85",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[var(--text-tertiary)]/50" />
                            <span className="h-2 w-2 rounded-full bg-[var(--text-tertiary)]/50" />
                            <span className="h-2 w-2 rounded-full bg-[var(--text-tertiary)]/50" />
                          </div>
                          <span className="meta-label text-[10px] text-[var(--accent-primary)]">
                            {item.routeLabel}
                          </span>
                        </div>

                        <div
                          className={cn(
                            "mt-4 h-20 rounded-lg border",
                            highlighted
                              ? "border-[var(--accent-primary)]/20 bg-[var(--bg-purple-tint)]/55"
                              : "border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/70",
                          )}
                        />

                        <div className="mt-3 grid grid-cols-3 gap-2.5">
                          <div className="h-14 rounded-lg bg-[var(--accent-primary)]" />
                          <div className="h-14 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/70" />
                          <div className="h-14 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/70" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="meta-label text-[var(--accent-primary)]">
                        {item.fig}
                      </span>
                      <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-tertiary)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 03 / Decisões do Projeto */}
      {project.decisions.length > 0 && (
        <section className="py-12 md:py-16">
          <Container>
            <p className="meta-label text-[var(--accent-primary)]">
              03 / DECISÕES DO PROJETO
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
              Escolhas de arquitetura &amp; interface
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {project.decisions.map((decision) => {
                const Icon = DECISION_ICONS[decision.icon] ?? Zap;
                return (
                  <div
                    key={decision.number}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent-primary)]/60 bg-[var(--bg-purple-tint)] text-[var(--accent-primary)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="meta-label text-[var(--text-tertiary)]">
                          {decision.number}
                        </span>
                      </div>

                      <h3 className="mt-6 text-lg font-semibold text-[var(--text-primary)]">
                        {decision.title}
                      </h3>
                      <p className="mt-3 text-sm leading-[1.68] text-[var(--text-secondary)]">
                        {decision.description}
                      </p>
                    </div>

                    {decision.result && (
                      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                        <p className="meta-label text-[var(--accent-primary)]">
                          RESULTADO
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-tertiary)]">
                          {decision.result}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Próximo Projeto */}
      <section className="pt-8">
        <Container>
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-[580px]">
              <p className="meta-label text-[var(--accent-primary)]">
                PRÓXIMO PROJETO · {nextProject.order} / {totalFormatted}
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-[1.08] text-[var(--text-primary)] sm:text-5xl">
                {nextProject.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-tertiary)] sm:text-base">
                {nextProject.shortDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-3 text-sm font-medium text-[#f2f1eb] transition-colors hover:bg-[#860de0]"
              >
                <span>Ver próximo projeto</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-primary)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-purple-tint)]"
              >
                <span>Todos os projetos</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent-primary)]" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

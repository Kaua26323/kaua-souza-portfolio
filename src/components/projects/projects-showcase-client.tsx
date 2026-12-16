"use client";

import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types/project";
import { ArrowDownUp, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type FilterValue = "Todos" | ProjectCategory;
type SortOrder = "latest" | "oldest";

interface ProjectsShowcaseClientProps {
  projects: Project[];
}

export function ProjectsShowcaseClient({
  projects,
}: ProjectsShowcaseClientProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("Todos");
  const [sortOrder, setSortOrder] = useState<SortOrder>("latest");

  const filterTabs = useMemo(() => {
    const categories: ProjectCategory[] = ["Full-Stack", "Front-End", "Back-End"];
    const tabs: { value: FilterValue; label: string; count: number }[] = [
      { value: "Todos", label: "Todos", count: projects.length },
    ];

    for (const category of categories) {
      const count = projects.filter((p) => p.category === category).length;
      if (count > 0) {
        tabs.push({ value: category, label: category, count });
      }
    }

    return tabs;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const base =
      activeFilter === "Todos"
        ? projects
        : projects.filter((p) => p.category === activeFilter);

    return [...base].sort((a, b) => {
      if (sortOrder === "latest") {
        if (b.year !== a.year) return b.year - a.year;
        return Number(a.order) - Number(b.order);
      }
      if (a.year !== b.year) return a.year - b.year;
      return Number(a.order) - Number(b.order);
    });
  }, [projects, activeFilter, sortOrder]);

  const padCount = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      {/* Filter & Sort Bar */}
      <div className="flex flex-col gap-4 border-y border-[var(--border-subtle)] py-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filtrar projetos por categoria"
          className="flex flex-wrap items-center gap-2"
        >
          {filterTabs.map((tab) => {
            const selected = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveFilter(tab.value)}
                className={cn(
                  "tabular cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                  selected
                    ? "border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]"
                    : "border border-transparent text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                )}
              >
                {tab.label} ({padCount(tab.count)})
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            setSortOrder((prev) => (prev === "latest" ? "oldest" : "latest"))
          }
          className="meta-label inline-flex cursor-pointer items-center gap-2 self-start text-[var(--text-tertiary)] transition-colors hover:text-[var(--accent-primary)] sm:self-auto"
          title="Alternar ordenação por ano"
        >
          <ArrowDownUp className="h-3.5 w-3.5" />
          <span>
            SORTED BY · {sortOrder === "latest" ? "LATEST" : "OLDEST"}
          </span>
        </button>
      </div>

      {/* Horizontal Showcase Cards */}
      <div className="mt-10 flex flex-col gap-8">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-200 hover:border-[var(--accent-primary)]/45 lg:grid-cols-12"
          >
            {/* Left Artwork */}
            <Link
              href={`/projects/${project.slug}`}
              className="relative block aspect-[16/11] overflow-hidden bg-[#0a0a0a] lg:col-span-6 lg:aspect-auto lg:min-h-[460px]"
            >
              <Image
                src={project.coverImage}
                alt={`Preview do projeto ${project.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>

            {/* Right Details */}
            <div className="flex flex-col justify-between gap-7 p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="meta-label text-[var(--accent-primary)]">
                    {project.order} · {project.badgeLabel}
                  </span>
                  <span className="meta-label text-[var(--text-tertiary)]">
                    {project.year}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[42px]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="mt-4 text-sm leading-[1.68] text-[var(--text-secondary)] sm:text-[15px]">
                  {project.shortDescription}
                </p>

                <div className="mt-7">
                  <p className="meta-label text-[var(--text-tertiary)]">
                    TECNOLOGIAS UTILIZADAS
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[#f2f1eb] transition-colors hover:bg-[#860de0]"
                >
                  <span>Ver detalhes</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                {project.isPrivateRepo || !project.repoUrl ? (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--text-tertiary)]">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Repositório privado</span>
                  </span>
                ) : (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-purple-tint)]"
                  >
                    <span>Código no GitHub</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--accent-primary)]" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

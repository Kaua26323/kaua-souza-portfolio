import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { profile } from "@/data/profile";
import { Container } from "@/components/layout/container";

export default function HomePage() {
  return (
    <section className="relative overflow-hidden">
      <Container className="py-14 lg:py-0">
        <div className="grid min-h-[calc(100vh-160px)] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Left Copy Column */}
          <div className="flex flex-col items-start lg:col-span-7 lg:py-20 lg:pr-14">
            <p className="text-base font-medium text-[var(--accent-primary)] sm:text-lg">
              Olá, eu sou
            </p>

            <h1 className="mt-4 font-serif text-6xl leading-[0.95] tracking-[-0.02em] text-[var(--text-primary)] sm:text-7xl md:text-8xl lg:text-[96px]">
              {profile.firstName}
              <br />
              {profile.lastName}
            </h1>

            <p className="mt-6 text-2xl font-medium tracking-[-0.02em] text-[var(--accent-primary)] sm:text-3xl md:text-4xl">
              {profile.role}
            </p>

            <p className="mt-6 max-w-[600px] text-base leading-[1.68] text-[var(--text-secondary)] sm:text-lg md:text-xl">
              {profile.homeDescription}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[var(--accent-primary)] px-7 py-3.5 text-sm font-medium text-[#f2f1eb] transition-all duration-200 hover:bg-[#860de0] sm:text-base"
              >
                <span>Ver projetos</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-lg border border-[var(--accent-primary)] bg-transparent px-7 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:bg-[var(--bg-purple-tint)] sm:text-base"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="relative flex flex-col justify-between lg:col-span-5 lg:h-full lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:my-10 lg:aspect-auto lg:min-h-[600px] lg:flex-1">
              <Image
                src={profile.portraitImage}
                alt={`Retrato de ${profile.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top grayscale contrast-[1.08] brightness-[0.94]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5 flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent-primary)] shadow-[0_0_12px_#9810fa]" />
                <span className="meta-label text-[#f2f1eb]">
                  {profile.locationTag}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

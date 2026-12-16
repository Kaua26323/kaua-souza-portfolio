import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { profile } from "@/data/profile";
import { Container } from "@/components/layout/container";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { EmailHighlightCard } from "@/components/contact/email-highlight-card";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com Kauã Souza por e-mail, WhatsApp, LinkedIn ou GitHub para projetos, orçamentos e parcerias.",
};

const CHANNELS = [
  {
    number: "01",
    name: "WhatsApp",
    handle: profile.whatsapp.display,
    description: profile.whatsapp.description,
    href: profile.whatsapp.url,
  },
  {
    number: "02",
    name: "LinkedIn",
    handle: profile.linkedin.display,
    description: profile.linkedin.description,
    href: profile.linkedin.url,
  },
  {
    number: "03",
    name: "GitHub",
    handle: profile.github.display,
    description: profile.github.description,
    href: profile.github.url,
  },
];

export default function ContactPage() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="pt-16 pb-14 md:pt-20 md:pb-20">
        <Container>
          <SectionEyebrow label="CONTATO" />

          <h1 className="mt-7 font-serif text-5xl leading-[1.03] tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl md:text-[72px]">
            Vamos conversar sobre
            <br />
            <em className="italic text-[var(--accent-primary)]">
              seu projeto.
            </em>
          </h1>

          <p className="mt-6 max-w-[660px] text-base leading-[1.65] text-[var(--text-secondary)] sm:text-lg">
            Precisa de um sistema, uma aplicação web ou uma solução
            personalizada para seu negócio? Entre em contato pelo canal de sua
            preferência para conversarmos sobre suas necessidades.
          </p>

          <div className="mt-12">
            <EmailHighlightCard />
          </div>
        </Container>
      </section>

      {/* 01 / Redes & Canais */}
      <section className="pt-8 md:pt-12">
        <Container>
          <p className="meta-label text-[var(--accent-primary)]">
            01 / REDES &amp; CANAIS
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
            Onde me encontrar
          </h2>

          <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {CHANNELS.map((channel) => (
              <a
                key={channel.number}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-3 py-7 transition-colors hover:bg-[var(--bg-surface)]/60 sm:px-3 md:grid-cols-12 md:gap-6"
              >
                <div className="flex items-center gap-6 md:col-span-3">
                  <span className="meta-label text-[var(--accent-primary)]">
                    {channel.number}
                  </span>
                  <span className="font-serif text-3xl text-[var(--text-primary)] sm:text-4xl">
                    {channel.name}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <span className="tabular text-sm tracking-[0.02em] text-[var(--text-secondary)]">
                    {channel.handle}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm text-[var(--text-tertiary)] sm:text-[15px]">
                    {channel.description}
                  </p>
                </div>

                <div className="flex justify-end md:col-span-1">
                  <ArrowUpRight className="h-5 w-5 text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="py-12 md:py-16">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-7 py-12 sm:px-12 md:px-16 md:py-16">
        <div className="max-w-[650px]">
          <p className="meta-label text-[var(--accent-primary)]">
            DISPONÍVEL PARA NOVOS PROJETOS
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl md:text-6xl">
            Tem um projeto em mente?
            <br />
            Vamos <em className="italic">tirar do papel.</em>
          </h2>

          <p className="mt-5 max-w-[540px] text-base leading-relaxed text-[var(--text-tertiary)] md:text-lg">
            Seja uma nova aplicação, um sistema de gestão ou a automação de
            processos, posso ajudar a transformar sua ideia em uma solução
            funcional.
          </p>

          <div className="mt-8">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-medium text-[#f2f1eb] transition-all duration-200 hover:bg-[#860de0]"
            >
              <span>Solicitar orçamento</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

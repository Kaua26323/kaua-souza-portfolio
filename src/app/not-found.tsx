import Link from "next/link";

import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-160px)] items-center py-20">
      <Container className="text-center">
        <p className="meta-label text-[var(--accent-primary)]">ERRO 404</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] text-[var(--text-primary)] sm:text-7xl">
          Página não{" "}
          <em className="italic text-[var(--accent-primary)]">encontrada.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-[460px] text-base text-[var(--text-tertiary)]">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <div className="mt-9">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-3 text-sm font-medium text-[#f2f1eb] transition-colors hover:bg-[#860de0]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para o início</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

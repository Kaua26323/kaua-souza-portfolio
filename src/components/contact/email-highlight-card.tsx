"use client";

import { profile } from "@/data/profile";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";

export function EmailHighlightCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--accent-primary)] bg-[var(--bg-surface)] p-7 sm:p-10 md:p-12">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[var(--status-green)]"
        />
        <span className="meta-label text-[var(--status-green)]">
          CANAL PRINCIPAL · CONTATO COMERCIAL
        </span>
      </div>

      <p className="mt-4 break-all font-serif text-3xl leading-[1.1] tracking-[-0.015em] text-[var(--text-primary)] sm:text-5xl md:text-[54px]">
        {profile.email}
      </p>

      <p className="mt-3 text-sm text-[var(--text-tertiary)] sm:text-base">
        Para solicitações de orçamento, propostas comerciais e parcerias.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3.5">
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-3 text-sm font-medium text-[#f2f1eb] transition-colors hover:bg-[#860de0]"
        >
          <span>Enviar e-mail</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--accent-primary)] bg-transparent px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-purple-tint)]"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[var(--status-green)]" />
              <span>E-mail copiado!</span>
            </>
          ) : (
            <>
              <span>Copiar e-mail</span>
              <Copy className="h-4 w-4 text-[var(--text-secondary)]" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

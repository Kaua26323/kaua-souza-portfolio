"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const NAV_ITEMS = [
  { label: "INÍCIO", href: "/" },
  { label: "SOBRE", href: "/about" },
  { label: "PROJETOS", href: "/projects" },
  { label: "CONTATO", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-primary/70 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
        >
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-accent-primary bg-[#0a0a0a] transition-transform duration-200 group-hover:scale-110">
            <Image
              src="/images/profile/logo.png"
              alt=""
              width={36}
              height={36}
              priority
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="text-sm font-semibold tracking-[0.12em] text-[var(--text-primary)]">
            KS<span className="text-[var(--accent-primary)]">.</span>CODE
          </span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-9 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-xs font-medium tracking-[0.12em] transition-colors",
                  active
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]",
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-1.5 left-0 mx-auto h-[2px] w-5 rounded-full bg-[var(--accent-primary)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3.5 md:flex">
          <ThemeToggle />
          <Link
            href="/contact"
            className="rounded-lg border border-[var(--accent-primary)] px-5 py-2.5 text-xs font-medium tracking-[0.1em] text-[var(--accent-primary)] uppercase transition-all duration-200 hover:bg-[var(--accent-primary)] hover:text-[#f2f1eb]"
          >
            VAMOS CONVERSAR
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] md:hidden">
          <Container className="flex flex-col gap-4 py-6">
            <nav aria-label="Navegação mobile" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-xs font-medium tracking-[0.12em] transition-colors",
                      active
                        ? "bg-[var(--bg-purple-tint)] text-[var(--accent-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-lg border border-[var(--accent-primary)] px-5 py-3 text-center text-xs font-medium tracking-[0.1em] text-[var(--accent-primary)] uppercase transition-colors hover:bg-[var(--accent-primary)] hover:text-[#f2f1eb]"
            >
              VAMOS CONVERSAR
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}

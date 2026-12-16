import { Container } from "@/components/layout/container";
import { profile } from "@/data/profile";

export function Footer() {
  const links = [
    { label: "E-mail", href: `mailto:${profile.email}`, external: false },
    { label: "WhatsApp", href: profile.whatsapp.url, external: true },
    { label: "LinkedIn", href: profile.linkedin.url, external: true },
    { label: "GitHub", href: profile.github.url, external: true },
  ];

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <Container className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
        <p className="text-sm text-[var(--text-tertiary)]">
          © {profile.year} {profile.name} · Todos os direitos reservados.
        </p>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}

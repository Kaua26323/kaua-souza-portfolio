# Requisitos — Portfólio KS.CODE (Kauã Souza)

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS v4 + `next-themes` (Dark padrão + Light)
- Fontes: `Instrument Serif` (títulos editoriais) + `Geist` (UI, corpo e metadados em uppercase + `tabular-nums`)
- Conteúdo estruturado em arrays tipados em `src/data/`
- Ícones: `lucide-react`

## Paleta Oficial (Figma)
- Dark Background: `#0A0A0A`
- Light Background: `#F2F1EB`
- Accent Primário: `#9810FA`
- Accent Secundário / Profundo: `#6F2EA8` / `#490968` / `#130420`
- Texto Primário (Dark): `#F2F1EB` | Secundário: `#D8D7D0` | Terciário: `#9B9B95`
- Borda Sutil (Dark): `#272727`
- Status Verde: `#10B981`

## Páginas
1. **Home (`/`)**: Hero split com apresentação, CTAs (`Ver projetos`, `Entrar em contato`), retrato e selo `BODOQUENA MS / BRASIL`.
2. **Sobre (`/about`)**: Hero editorial com Quick Facts e retrato + `01 — Story & Philosophy` + `02 — Competências`.
3. **Projetos (`/projects`)**: Header editorial, barra de filtros com contadores dinâmicos e ordenação (`LATEST` / `OLDEST`), showcase horizontal dos 7 projetos, strip Open Source e CTA final.
4. **Detalhes do Projeto (`/projects/[slug]`)**: Hero com links, Hero Cover Showcase (`FIG 01`), `01 / SOBRE O PROJETO` (funcionalidades 01–06 + sidebar de stack e acesso direto), `02 / IMAGENS DO PROJETO` (3 telas `FIG 02–04`), `03 / DECISÕES DO PROJETO` (3 cards com resultado) e card de Próximo Projeto.
5. **Contato (`/contact`)**: Hero editorial, card de canal principal com `kaua26323@gmail.com` (`Enviar e-mail` + `Copiar e-mail`) e `01 / REDES & CANAIS` (WhatsApp, LinkedIn, GitHub).

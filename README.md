# KS.CODE — Portfólio | Kauã Souza

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-9810FA?style=flat-square)

Portfólio pessoal de **Kauã Souza** (**KS.CODE**), Desenvolvedor Full Stack focado em sistemas e aplicações web sob medida para automatizar processos, otimizar operações e impulsionar negócios com tecnologia.

![Preview do Portfólio KS.CODE](./public/images/profile/preview.png)

## Funcionalidades

- **Design editorial e responsivo:** tipografia combinando `Instrument Serif` e `Geist`, layout adaptável para desktop e mobile e destaque visual com `CursorGlow`.
- **Tema escuro e claro:** alternância entre temas via `next-themes` com ícone animado e transição suave de cores em toda a interface (respeitando `prefers-reduced-motion`).
- **Vitrine de projetos interativa:** filtragem por categoria (`Todos`, `Full-Stack`, `Front-End`, `Back-End`) e ordenação cronológica (`mais recentes` / `mais antigos`).
- **Páginas de estudo de caso:** rotas dinâmicas `/projects/[slug]` pré-renderizadas estaticamente (`generateStaticParams`) com decisões técnicas, galeria e navegação para o próximo projeto.
- **Página Sobre e Contato:** trajetória profissional, princípios de engenharia, competências técnicas e canais diretos (e-mail com cópia rápida, WhatsApp, LinkedIn e GitHub).
- **SEO e Metadados:** configuração de `metadataBase`, canonical URL, Open Graph, Twitter Cards, `sitemap.xml`, `robots.txt` e `site.webmanifest`.

## Rotas da Aplicação

| Rota | Descrição |
| --- | --- |
| `/` | Página inicial com apresentação, retrato editorial e CTAs principais |
| `/about` | Trajetória, filosofia de desenvolvimento e competências técnicas |
| `/projects` | Listagem completa de projetos com filtros por categoria e ordenação |
| `/projects/[slug]` | Detalhes completos de cada projeto e decisões arquiteturais |
| `/contact` | Cartão de e-mail em destaque e canais diretos de contato |

## Tecnologias

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router + Turbopack)
- **Biblioteca UI:** [React 19](https://react.dev/)
- **Linguagem:** [TypeScript 5](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/), `clsx` e `tailwind-merge`
- **Tema:** [next-themes](https://github.com/pacocoursey/next-themes)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Fontes:** `Geist` e `Instrument Serif` via `next/font/google`

## Estrutura do Projeto

```text
.
├── public/
│   ├── favicon_io/          # Favicons e site.webmanifest
│   └── images/
│       ├── profile/         # Logo, retrato e imagem de preview (OG)
│       └── projects/        # Capturas de tela dos projetos
├── src/
│   ├── app/
│   │   ├── about/           # Página Sobre
│   │   ├── contact/         # Página Contato
│   │   ├── projects/        # Vitrine e rotas dinâmicas [slug]
│   │   ├── globals.css      # Tokens de tema e estilos globais
│   │   ├── layout.tsx       # RootLayout, fontes e metadados SEO
│   │   ├── not-found.tsx    # Página 404 personalizada
│   │   ├── page.tsx         # Página inicial
│   │   ├── robots.ts        # Geração dinâmica de robots.txt
│   │   └── sitemap.ts       # Geração dinâmica de sitemap.xml
│   ├── components/
│   │   ├── contact/         # Componentes da página de contato
│   │   ├── layout/          # Header, Footer, Container e ThemeToggle
│   │   ├── projects/        # Filtros e listagem client-side de projetos
│   │   ├── providers/       # ThemeProvider
│   │   └── ui/              # CtaBanner, CursorGlow e SectionEyebrow
│   ├── data/                # Dados estruturados (perfil, sobre e projetos)
│   ├── lib/                 # Utilitários compartilhados (cn)
│   └── types/               # Tipagens TypeScript
├── LICENSE
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Como Executar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior
- `npm` (incluso no Node.js)

### Passo a passo

1. Clone o repositório:

```bash
git clone https://github.com/Kaua26323/my-portifolio.git
cd my-portifolio
```

2. Instale as dependências:

```bash
npm install
```

3. *(Opcional)* Crie um arquivo `.env.local` na raiz do projeto para definir a URL base usada em metadados, `sitemap.xml` e `robots.txt`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> Caso não seja definida, a aplicação utiliza `https://kscode.dev` como padrão.

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com Turbopack |
| `npm run build` | Gera o build otimizado de produção |
| `npm run start` | Inicia o servidor de produção após o build |
| `npm run lint` | Executa a verificação de lint do Next.js |
| `npm run typecheck` | Valida a tipagem TypeScript (`tsc --noEmit`) |

## Variáveis de Ambiente

| Variável | Obrigatória | Padrão | Descrição |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Não | `https://kscode.dev` | URL pública base utilizada em `metadataBase`, Open Graph, `sitemap.xml` e `robots.txt` |

## Contato

**Kauã Souza** — Desenvolvedor Full Stack

- **GitHub:** [github.com/Kaua26323](https://github.com/Kaua26323)
- **LinkedIn:** [linkedin.com/in/kauadeveloper](https://www.linkedin.com/in/kauadeveloper/)
- **WhatsApp:** [+55 (67) 99605-3160](https://wa.me/5567996053160)
- **E-mail:** [kaua26323@gmail.com](mailto:kaua26323@gmail.com)

## Licença

Este projeto está licenciado sob a **Licença MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

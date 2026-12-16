export interface AboutPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface AboutCompetency {
  number: string;
  title: string;
  description: string;
  skills: string[];
}

export const aboutData = {
  hero: {
    eyebrow: "SOBRE MIM",
    headlineStart: "Desenvolvendo soluções com propósito, simplicidade e",
    headlineAccent: "precisão.",
    leadCopy:
      "Desenvolvo soluções digitais personalizadas para empresas que desejam reduzir tarefas manuais, melhorar suas operações e crescer com eficiência. Da ideia à implementação, cada solução é construída pensando nas necessidades do seu negócio.",
    portraitCaptionLeft: "KAUÃ SOUZA — DESENVOLVEDOR FULL STACK",
    portraitCaptionRight: "2026",
  },
  story: {
    sectionNumber: "01 / HISTÓRIA & FILOSOFIA",
    title: "Minha trajetória na tecnologia.",
    paragraphs: [
      "Minha jornada no desenvolvimento começou pela curiosidade de entender como aplicações web funcionam por baixo dos panos e rapidamente evoluiu para a construção de sistemas completos — do design de interfaces responsivas até modelagem de banco de dados, autenticação e APIs seguras.",
      "Desde então, venho me dedicando à construção de aplicações completas, explorando desde os fundamentos da computação até a arquitetura de software. Acredito que desenvolver vai além de escrever código: envolve compreender problemas, tomar boas decisões e construir soluções que permaneçam confiáveis ao longo do tempo",
    ],
    quote:
      "“Valorizo a simplicidade, a segurança e a facilidade de manutenção do software”",
    principles: [
      {
        number: "01",
        title: "Simplicidade",
        description:
          "Resolver problemas complexos sem adicionar complexidade desnecessária à solução.",
      },
      {
        number: "02",
        title: "Qualidade e segurança",
        description:
          "Construir sistemas confiáveis, seguros e preparados para evoluir com o tempo.",
      },
      {
        number: "03",
        title: "Evolução contínua",
        description:
          "Buscar constantemente novos conhecimentos e melhores formas de resolver problemas.",
      },
    ] satisfies AboutPrinciple[],
  },
  competencies: {
    eyebrow: "02 / COMPETÊNCIAS",
    headline: "Stack técnica & frentes de atuação",
    items: [
      {
        number: "01",
        title: "Front-End & Interfaces",
        description:
          "Construção de interfaces responsivas e acessíveis, com foco em usabilidade, consistência visual e desempenho.",
        skills: [
          "HTML5",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
        ],
      },
      {
        number: "02",
        title: "Back-End & APIs",
        description:
          "Desenvolvimento de regras de negócio, APIs e integrações, com foco em segurança, organização e confiabilidade.",
        skills: ["Node.js", "Express.js", "REST APIs", "Zod"],
      },
      {
        number: "03",
        title: "Banco de Dados & Persistência",
        description:
          "Modelagem e gerenciamento de dados relacionais e NoSQL, priorizando integridade, consultas eficientes e persistência confiável.",
        skills: [
          "SQL",
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "Prisma ORM",
          "Mongoose",
          "Drizzle ORM",
        ],
      },
      {
        number: "04",
        title: "Qualidade & Entrega",
        description:
          "Testes, versionamento e publicação de aplicações, buscando reduzir regressões e manter sistemas estáveis em produção.",
        skills: [
          "Git & GitHub",
          "Docker",
          "AWS",
          "Vitest",
          "Supertest",
          "Playwright",
        ],
      },
    ] satisfies AboutCompetency[],
  },
};

import type { Project } from "@/types/project";

const imagePreview = "/images/projects/previews";
const projectImage = "/images/projects";
const DEFAULT_COVER_CAPTION = "FIG 01 — VISÃO GERAL DA INTERFACE";

export const projects: Project[] = [
  {
    slug: "dally-games",
    order: "01",
    badgeLabel: "APLICAÇÃO WEB",
    category: "Front-End",
    year: 2025,
    title: "Dally Games",
    shortDescription:
      "Aplicação web para explorar um catálogo de jogos, consultar informações detalhadas sobre cada título e organizar uma lista personalizada de favoritos. Os dados são obtidos por meio de APIs externas.",
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React-Icons",
      "React-Toastify",
    ],
    coverImage: `${imagePreview}/dally-games.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    repoUrl: "https://github.com/Kaua26323/Dev-Games",
    repoLabel: "github.com/Kaua26323/Dev-Games",
    about: {
      headline: "Descoberta fluida, busca rápida e catálogo vivo",
      paragraphs: [
        "O Dally Games é um aplicativo web desenvolvido em Next.js para descobrir e explorar jogos de forma rápida e intuitiva. Ele consome APIs externas para exibir títulos em destaque, permitir buscas instantâneas por nome e apresentar páginas completas de detalhes para cada jogo.",
        "Além da navegação pelo catálogo, o usuário pode gerenciar sua própria lista de jogos favoritos para acesso rápido, contando com metadados dinâmicos otimizados para SEO em cada rota e uma interface responsiva pensada para destacar as capas e capturas de cada título.",
      ],
      features: [
        {
          number: "01",
          title: "Jogo do Dia",
          description:
            "Destaque diário dinâmico na página inicial para descobrir novos títulos.",
        },
        {
          number: "02",
          title: "Catálogo & Busca",
          description:
            "Pesquisa rápida por título e exploração fluida por lista selecionada.",
        },
        {
          number: "03",
          title: "Detalhes do Jogo",
          description:
            "Página dedicada com capa, sinopse, gêneros, plataformas e screenshots.",
        },
        {
          number: "04",
          title: "Jogos Favoritos",
          description:
            "Salve e organize seus jogos preferidos no perfil com acesso imediato.",
        },
        {
          number: "05",
          title: "SEO Dinâmico",
          description:
            "Metadados gerados sob demanda para cada rota de jogo no Next.js.",
        },
        {
          number: "06",
          title: "Design Responsivo",
          description:
            "Interface adaptada para desktop, tablet e dispositivos móveis.",
        },
      ],
      specs: [
        { label: "FRAMEWORK", value: "Next.js (App Router + SSR)" },
        { label: "LINGUAGEM", value: "TypeScript (Strict Mode)" },
        { label: "ESTILIZAÇÃO", value: "Tailwind CSS" },
        { label: "FEEDBACK UI", value: "React-Toastify + React-Icons" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "HOME · /",
        title: "Home & Jogo do Dia",
        image: `${projectImage}/games_1.png`,
        description:
          "Destaque diário no topo, busca por título e grade de recomendação.",
      },
      {
        fig: "FIG 03",
        routeLabel: "RANDOM · /",
        title: "Jogo aleatório",
        image: `${projectImage}/games_2.png`,
        description:
          "Mecanismo de rotação aleatória para apresentar um jogo diferente.",
      },
      {
        fig: "FIG 04",
        routeLabel: "GAME · /game/[id]",
        title: "Detalhes & Especificações",
        image: `${projectImage}/games_3.png`,
        description:
          "Capa expandida, descrição completa, gêneros e plataformas compatíveis.",
      },
      {
        fig: "FIG 05",
        routeLabel: "GAME · /game/[id]",
        title: "Recomendações de Jogos",
        image: `${projectImage}/games_4.png`,
        description:
          "Dentro da página de detalhes, sugestões de jogos com navegação rápida.",
      },
      {
        fig: "FIG 06",
        routeLabel: "PROFILE · /profile",
        title: "Perfil & Jogos Favoritos",
        image: `${projectImage}/games_6.png`,
        description:
          "Lista salva pelo usuário com remoção rápida e notificações toast.",
      },
      {
        fig: "FIG 07",
        routeLabel: "PROFILE · /profile",
        title: "Perfil & Jogos Favoritos",
        image: `${projectImage}/games_5.png`,
        description: "Estado vazio da lista de favoritos no perfil.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "zap",
        title: "SSR & Metadados Dinâmicos",
        description:
          "Adotei Server Components e geração dinâmica de metadados no Next.js para cada página de jogo.",
        result:
          "Carregamento inicial mais veloz, bundle cliente enxuto e compartilhamento otimizado para SEO.",
      },
    ],
  },
  {
    slug: "dev-task",
    order: "02",
    badgeLabel: "FULL-STACK · REAL-TIME",
    category: "Full-Stack",
    year: 2025,
    title: "Dev Task",
    shortDescription:
      "Aplicativo de gerenciamento de tarefas que permite criar, visualizar e organizar demandas com autenticação Google OAuth, atualizações em tempo real via Firestore e controle de visibilidade pública ou privada.",
    techStack: [
      "React",
      "Next.js",
      "Next-auth",
      "TypeScript",
      "Firebase",
      "CSS Modules",
      "React-Icons",
      "React-Toastify",
    ],
    coverImage: `${imagePreview}/dev-task.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    repoUrl: "https://github.com/Kaua26323/Dev-Task",
    repoLabel: "github.com/Kaua26323/Dev-Task",
    about: {
      headline: "Organização colaborativa com sincronização instantânea",
      paragraphs: [
        "O Dev Task foi construído para centralizar demandas individuais e compartilhadas em um único ambiente. Com autenticação integrada via Google OAuth (NextAuth), cada usuário acessa seu painel protegido e gerencia tarefas com atualização imediata via Firestore onSnapshot.",
        "Ao marcar uma tarefa como pública, o sistema gera uma página dedicada que pode ser compartilhada via link, receber comentários e registrar interações de curtir e descurtir em tempo real.",
      ],
      features: [
        {
          number: "01",
          title: "Autenticação Google OAuth",
          description:
            "Login seguro com sessões gerenciadas pelo NextAuth e proteção de rotas privadas.",
        },
        {
          number: "02",
          title: "Tempo Real com Firestore",
          description:
            "Atualização instantânea das tarefas via onSnapshot sem recarregar a página.",
        },
        {
          number: "03",
          title: "Visibilidade Pública/Privada",
          description:
            "Controle granular para manter demandas internas ou compartilhar via link direto.",
        },
        {
          number: "04",
          title: "Comentários & Curtidas",
          description:
            "Discussão em tarefas públicas e feedback de like/dislike com contadores em tempo real.",
        },
        {
          number: "05",
          title: "Métricas na Home",
          description:
            "Contadores dinâmicos exibindo o volume total de posts e comentários ativos.",
        },
        {
          number: "06",
          title: "Feedback Imediato",
          description:
            "Notificações toast claras para ações de cópia de link, criação e remoção.",
        },
      ],
      specs: [
        { label: "FRAMEWORK", value: "Next.js + TypeScript" },
        { label: "AUTENTICAÇÃO", value: "NextAuth (Google OAuth)" },
        { label: "BANCO DE DADOS", value: "Firebase Firestore" },
        { label: "ESTILIZAÇÃO", value: "CSS Modules" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "HOME · /",
        title: "Apresentação & Métricas",
        image: `${projectImage}/tasks_1.png`,
        description:
          "Landing objetiva com contadores ao vivo de posts e comentários da comunidade.",
      },
      {
        fig: "FIG 03",
        routeLabel: "HOME · /",
        title: "Usuário Autenticado",
        image: `${projectImage}/tasks_2.png`,
        description:
          "Página inicial com usuário logado, botão de logout e acesso ao painel de tarefas.",
      },
      {
        fig: "FIG 04",
        routeLabel: "DASHBOARD · /dashboard",
        title: "Painel de Tarefas e Lista",
        image: `${projectImage}/tasks_4.png`,
        description:
          "Listagem de tarefas com visibilidade, interações e ações rápidas de exclusão.",
      },
      {
        fig: "FIG 05",
        routeLabel: "DASHBOARD · /dashboard",
        title: "Criação de Tarefas",
        image: `${projectImage}/tasks_3.png`,
        description:
          "Criação rápida de demandas, toggle de tarefa pública e feedback imediato.",
      },
      {
        fig: "FIG 06",
        routeLabel: "TASK · /task/[id]",
        title: "Detalhes & Comentários",
        image: `${projectImage}/tasks_6.png`,
        description:
          "Página dedicada de tarefa pública com comentários em tempo real e botões de feedback.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "database",
        title: "Listeners em Tempo Real",
        description:
          "Utilizei assinaturas onSnapshot do Firestore para refletir novas tarefas, curtidas e comentários imediatamente na tela.",
        result:
          "Fluxo colaborativo fluido sem necessidade de polling manual ou refresh constante.",
      },
      {
        number: "DECISÃO 02",
        icon: "shield",
        title: "Proteção no Servidor via NextAuth",
        description:
          "Validei a sessão antes de renderizar o painel administrativo para impedir acesso indevido.",
        result:
          "Rotas privadas seguras e experiência limpa de redirecionamento para visitantes.",
      },
    ],
  },
  {
    slug: "client-flow",
    order: "03",
    badgeLabel: "SAAS · GESTÃO & CRM",
    category: "Full-Stack",
    year: 2025,
    title: "Client Flow",
    shortDescription:
      "Aplicação projetada para otimizar fluxos de trabalho e aumentar a produtividade, oferecendo uma base sólida para gerenciar clientes, chamados (tickets) e dados essenciais com Prisma, Zod e NextAuth.",
    techStack: [
      "React",
      "Next.js",
      "Next-auth",
      "Prisma",
      "Axios",
      "TypeScript",
      "Tailwind CSS",
      "React-Hook-Form",
      "Zod",
      "React-Icons",
      "React-Toastify",
    ],
    coverImage: `${imagePreview}/client-flow.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    repoUrl: "https://github.com/Kaua26323/Controle-Dev",
    repoLabel: "github.com/Kaua26323/Controle-Dev",
    about: {
      headline: "Controle operacional de clientes e chamados sem planilhas",
      paragraphs: [
        "O Client Flow (Dev Controle) foi desenhado para atender equipes e prestadores de serviço que precisam registrar clientes, acompanhar chamados em aberto e encerrar atendimentos com histórico organizado.",
        "Toda a camada de entrada de dados combina React Hook Form e Zod, garantindo consistência ponta a ponta antes mesmo das requisições chegarem às rotas de API integradas ao Prisma ORM.",
      ],
      features: [
        {
          number: "01",
          title: "Gestão de Clientes",
          description:
            "Cadastro completo com e-mail, telefone, endereço e exclusão segura.",
        },
        {
          number: "02",
          title: "Fluxo de Chamados",
          description:
            "Abertura, visualização em modal e encerramento de tickets vinculados a cada cliente.",
        },
        {
          number: "03",
          title: "Abertura Pública por E-mail",
          description:
            "Portal dedicado para o cliente localizar seu cadastro e abrir um chamado rapidamente.",
        },
        {
          number: "04",
          title: "Validação com Zod",
          description:
            "Regras rigorosas nos formulários de cadastro e criação de tickets.",
        },
        {
          number: "05",
          title: "Persistência com Prisma",
          description:
            "Modelagem clara entre usuários, clientes e chamados com total segurança de tipos.",
        },
        {
          number: "06",
          title: "Sessões Autenticadas",
          description:
            "Cada operador gerencia exclusivamente sua própria carteira de clientes e tickets.",
        },
      ],
      specs: [
        { label: "FRAMEWORK", value: "Next.js + TypeScript" },
        { label: "ORM & DADOS", value: "Prisma ORM + Axios" },
        { label: "FORMULÁRIOS", value: "React Hook Form + Zod" },
        { label: "AUTENTICAÇÃO", value: "NextAuth" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "HOME · /",
        title: "Página Inicial",
        image: `${projectImage}/control_1.png`,
        description:
          "Apresentação do sistema de atendimentos e clientes com acesso para login.",
      },
      {
        fig: "FIG 03",
        routeLabel: "HOME · /",
        title: "Sessão Autenticada",
        image: `${projectImage}/control_2.png`,
        description:
          "Cabeçalho autenticado com acesso direto ao painel administrativo e logout.",
      },
      {
        fig: "FIG 04",
        routeLabel: "DASHBOARD · /dashboard",
        title: "Painel de Chamados",
        image: `${projectImage}/control_3.png`,
        description:
          "Tabela com chamados em aberto, data de cadastro, status e ações rápidas.",
      },
      {
        fig: "FIG 05",
        routeLabel: "NEW · /dashboard/new",
        title: "Novo Chamado",
        image: `${projectImage}/control_4.png`,
        description:
          "Formulário para abrir um chamado descrevendo o problema e selecionando o cliente.",
      },
      {
        fig: "FIG 06",
        routeLabel: "CUSTOMERS · /dashboard/customer",
        title: "Base de Clientes",
        image: `${projectImage}/control_5.png`,
        description:
          "Cards organizados com nome, e-mail, telefone e ação de exclusão de clientes.",
      },
      {
        fig: "FIG 07",
        routeLabel: "NEW · /dashboard/customer/new",
        title: "Cadastro de Cliente",
        image: `${projectImage}/control_6.png`,
        description:
          "Formulário validado com Zod para registrar nome completo, telefone, e-mail e endereço.",
      },
      {
        fig: "FIG 08",
        routeLabel: "OPEN · /open",
        title: "Portal de Abertura",
        image: `${projectImage}/control_7.png`,
        description:
          "Fluxo simplificado para buscar cliente por e-mail cadastrado e abrir chamado.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "database",
        title: "Modelagem Relacional com Prisma",
        description:
          "Estruturei o relacionamento entre usuários, clientes e chamados garantindo integridade referencial.",
        result:
          "Consultas previsíveis e proteção contra exclusão de clientes com tickets ativos.",
      },
      {
        number: "DECISÃO 02",
        icon: "shield",
        title: "Validação Dupla (Cliente + API)",
        description:
          "Reaproveitei schemas claros de validação no formulário e nas rotas de API.",
        result:
          "Mensagens de erro amigáveis no front-end e blindagem contra payloads inválidos.",
      },
      {
        number: "DECISÃO 03",
        icon: "layers",
        title: "Modal de Inspeção Rápida",
        description:
          "Permiti consultar detalhes completos do ticket e dados do cliente sem sair da listagem.",
        result:
          "Atendimento mais ágil e menor fadiga de navegação durante o expediente.",
      },
    ],
  },
  {
    slug: "dev-links",
    order: "04",
    badgeLabel: "WEB APP · FIREBASE",
    category: "Full-Stack",
    year: 2025,
    title: "Dev Links",
    shortDescription:
      "Plataforma para gerenciar e compartilhar todos os seus links importantes em um só lugar. Permite criar uma página personalizada com links sociais, aparência customizável, rotas privadas e atualização em tempo real.",
    techStack: [
      "React",
      "Vite",
      "TypeScript",
      "React Router DOM",
      "Tailwind CSS",
      "Firebase",
      "React-Icons",
      "React-Toastify",
    ],
    coverImage: `${imagePreview}/dev-links.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    repoUrl: "https://github.com/Kaua26323/DevLinks",
    repoLabel: "github.com/Kaua26323/DevLinks",
    about: {
      headline: "Identidade digital centralizada com personalização ao vivo",
      paragraphs: [
        "O Dev Links funciona como um hub de links estilo Linktree com controle total de estética. Após cadastro e login via Firebase Authentication, o usuário acessa o painel administrativo para criar links escolhendo cor do texto, cor de fundo e peso da fonte com preview em tempo real.",
        "A aplicação também conta com tela dedicada para gerenciar links de redes sociais (YouTube, Instagram e Facebook), proteção de rotas privadas com React Router DOM e persistência em tempo real no Cloud Firestore.",
      ],
      features: [
        {
          number: "01",
          title: "Preview em Tempo Real",
          description:
            "Visualize exatamente como o botão do link ficará enquanto escolhe texto, cores e peso da fonte.",
        },
        {
          number: "02",
          title: "Customização Visual",
          description:
            "Seletores dedicados para cor de fundo, cor do texto e estilo de fonte (Normal, Bold, Extrabold).",
        },
        {
          number: "03",
          title: "Gestão de Redes Sociais",
          description:
            "Tela exclusiva para atualizar URLs de YouTube, Instagram e Facebook exibidas na página.",
        },
        {
          number: "04",
          title: "Cadastro, Login & Rotas Privadas",
          description:
            "Autenticação por e-mail e senha com Firebase Auth protegendo toda a área administrativa.",
        },
        {
          number: "05",
          title: "Firestore em Tempo Real",
          description:
            "Alterações no admin refletem imediatamente na página pública de links.",
        },
        {
          number: "06",
          title: "Design Responsivo",
          description:
            "Experiência otimizada para acessos vindos de bios de redes sociais no celular e desktop.",
        },
      ],
      specs: [
        { label: "STACK FRONT-END", value: "React + Vite + TypeScript" },
        { label: "ROTEAMENTO", value: "React Router DOM" },
        { label: "BACKEND", value: "Firebase Auth + Firestore" },
        { label: "ESTILIZAÇÃO", value: "Tailwind CSS" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "LOGIN · /login",
        title: "Tela de Login",
        image: `${projectImage}/links_1.png`,
        description:
          "Autenticação por e-mail e senha integrada ao Firebase Authentication.",
      },
      {
        fig: "FIG 03",
        routeLabel: "REGISTER · /register",
        title: "Cadastro de Conta",
        image: `${projectImage}/links_2.png`,
        description:
          "Criação de nova conta com usuário, e-mail e senha para montar sua página.",
      },
      {
        fig: "FIG 04",
        routeLabel: "HOME · /",
        title: "Página Inicial (Sem Links)",
        image: `${projectImage}/links_3.png`,
        description:
          "Estado inicial da página pública exibindo nome do perfil e ícones de redes sociais.",
      },
      {
        fig: "FIG 05",
        routeLabel: "ADMIN · /admin",
        title: "Editor & Preview ao Vivo",
        image: `${projectImage}/links_4.png`,
        description:
          "Formulário com color pickers, escolha de peso de fonte e prévia instantânea do botão.",
      },
      {
        fig: "FIG 06",
        routeLabel: "ADMIN · /admin",
        title: "Gerenciamento de Links",
        image: `${projectImage}/links_5.png`,
        description:
          "Listagem dos links salvos com visualização das cores aplicadas e remoção rápida.",
      },
      {
        fig: "FIG 07",
        routeLabel: "SOCIAL · /admin/social",
        title: "Minhas Redes Sociais",
        image: `${projectImage}/links_6.png`,
        description:
          "Configuração centralizada das URLs de YouTube, Instagram e Facebook.",
      },
      {
        fig: "FIG 08",
        routeLabel: "HOME · /",
        title: "Página Pública Completa",
        image: `${projectImage}/links_7.png`,
        description:
          "Visualização final reunindo os links personalizados e os ícones sociais no rodapé.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "layout",
        title: "Preview Instantâneo no Cadastro",
        description:
          "Reutilizei o mesmo componente visual do card na prévia do formulário administrativo.",
        result:
          "Zero surpresas visuais após salvar — o editor reflete exatamente o resultado final.",
      },
      {
        number: "DECISÃO 02",
        icon: "shield",
        title: "Wrapper de Rotas Protegidas",
        description:
          "Criei um guard dedicado escutando o estado de autenticação do Firebase.",
        result:
          "Proteção consistente do painel sem flashes de conteúdo restrito.",
      },
      {
        number: "DECISÃO 03",
        icon: "zap",
        title: "Persistência Leve em NoSQL",
        description:
          "Estruturei os links e redes em coleções enxutas no Firestore.",
        result:
          "Carregamento quase instantâneo na página pública mesmo em conexões móveis.",
      },
    ],
  },
  {
    slug: "pizzaria-app",
    order: "05",
    badgeLabel: "FULL-STACK · DASHBOARD",
    category: "Full-Stack",
    year: 2025,
    title: "Pizzaria App",
    shortDescription:
      "Aplicativo web full-stack para uma pizzaria construído com Next.js, SCSS e API própria em Node.js, Express e Prisma. Oferece autenticação segura, painel para acompanhar e finalizar pedidos, e gestão de categorias e produtos com upload de imagens.",
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Sass / SCSS",
      "Axios",
      "Cookies-Next",
      "React-Icons",
      "Sonner",
      "Node.js",
      "Express",
      "Prisma",
    ],
    coverImage: `${imagePreview}/pizzaria-app.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    repoUrl: "https://github.com/Kaua26323/Web-Pizzaria-Frontend",
    repoLabel: "github.com/Kaua26323/Web-Pizzaria-Frontend",
    about: {
      headline: "Gestão ágil da cozinha e do cardápio em tempo real",
      paragraphs: [
        "O Pizzaria App conecta o salão e a cozinha por meio de um painel web em Next.js estilizado com SCSS Modules integrado a uma API REST dedicada (Pizzaria-Backend) em Node.js, Express e Prisma ORM.",
        "Atendentes e gestores acompanham pedidos por mesa, inspecionam os itens solicitados e concluem ordens com atualização imediata, além de gerenciar categorias e produtos com upload de imagens tratado com Multer no back-end.",
      ],
      features: [
        {
          number: "01",
          title: "Painel de Pedidos",
          description:
            "Listagem de mesas ativas com atualização via Server Components e modal de detalhes do pedido.",
        },
        {
          number: "02",
          title: "Finalização de Ordens",
          description:
            "Conclusão de pedidos com gerenciamento via React Context e feedback com Sonner.",
        },
        {
          number: "03",
          title: "Gestão de Categorias",
          description:
            "Criação simplificada de novas seções para estruturar o cardápio.",
        },
        {
          number: "04",
          title: "Cadastro com Upload",
          description:
            "Inclusão de produtos com foto (Multer no back-end), preço, descrição e vínculo de categoria.",
        },
        {
          number: "05",
          title: "Autenticação JWT + Middleware",
          description:
            "Token JWT armazenado em cookies (`next/headers` e `cookies-next`) com proteção de rotas.",
        },
        {
          number: "06",
          title: "API REST Dedicada",
          description:
            "Back-end separado em Node.js, Express, Prisma e bcryptjs integrado via Axios.",
        },
      ],
      specs: [
        { label: "FRONT-END", value: "Next.js + TypeScript + SCSS" },
        { label: "BACK-END", value: "Node.js + Express + Prisma" },
        { label: "HTTP & AUTH", value: "Axios + JWT + Cookies-Next" },
        { label: "NOTIFICAÇÕES", value: "Sonner + React Context" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "DASHBOARD · /dashboard",
        title: "Últimos Pedidos",
        description:
          "Fila de pedidos abertos organizados por mesa com botão de atualização.",
      },
      {
        fig: "FIG 03",
        routeLabel: "CATEGORY · /dashboard/category",
        title: "Nova Categoria",
        description:
          "Cadastro direto para manter o cardápio organizado por grupos.",
      },
      {
        fig: "FIG 04",
        routeLabel: "PRODUCT · /dashboard/product",
        title: "Cadastro de Produto",
        description:
          "Upload de imagem com preview imediato, seleção de categoria e precificação.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "shield",
        title: "Sessão em Cookies + Middleware",
        description:
          "Armazenei o token JWT em cookies para validar acessos ainda no servidor do Next.js via middleware.",
        result:
          "Rotas administrativas protegidas antes mesmo de carregar dados sensíveis no navegador.",
      },
      {
        number: "DECISÃO 02",
        icon: "code",
        title: "Upload com Pré-visualização Local",
        description:
          "Validei formato de imagem e exibi preview instantâneo antes do envio multipart para o endpoint Multer da API.",
        result:
          "Menos erros de cadastro e feedback claro para quem opera o cardápio diariamente.",
      },
      {
        number: "DECISÃO 03",
        icon: "zap",
        title: "Modal de Detalhes da Mesa",
        description:
          "Centralizei itens, quantidades e botão de concluir pedido em um modal controlado por React Context.",
        result:
          "Agilidade na operação de pico da cozinha sem trocar de página.",
      },
    ],
  },
  {
    slug: "crypto-coin",
    order: "06",
    badgeLabel: "FRONT-END · FINANÇAS & API",
    category: "Front-End",
    year: 2025,
    title: "Crypto Coin",
    shortDescription:
      "Aplicação web que consome a API CoinCap para apresentar informações em tempo real sobre criptomoedas, permitindo pesquisar ativos específicos e consultar preço, capitalização de mercado e volume com paginação.",
    techStack: [
      "React",
      "Vite",
      "TypeScript",
      "React Router DOM",
      "CSS Modules",
      "React-Icons",
      "React-Toastify",
    ],
    coverImage: `${imagePreview}/crypto-coin.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    repoUrl: "https://github.com/Kaua26323/CryptoCoin",
    repoLabel: "github.com/Kaua26323/CryptoCoin",
    about: {
      headline: "Dados financeiros claros e escaneáveis em tempo real",
      paragraphs: [
        "O Crypto Coin (DevCurrency) é uma aplicação SPA construída com React, Vite e TypeScript que consome dados ao vivo da API CoinCap para acompanhar as principais criptomoedas do mercado. A interface destaca preço atual, valor de mercado, volume nas últimas 24 horas e variação percentual com leitura imediata.",
        "Além da tabela principal com carregamento paginado e adaptação responsiva para mobile, o usuário pode pesquisar diretamente qualquer moeda e navegar via React Router DOM para uma página dedicada com indicadores formatados em dólar americano.",
      ],
      features: [
        {
          number: "01",
          title: "Cotações em Tempo Real",
          description:
            "Integração direta com a API CoinCap para exibir valores atualizados de mercado.",
        },
        {
          number: "02",
          title: "Busca Direta por Ativo",
          description:
            "Campo de pesquisa que direciona imediatamente aos detalhes da criptomoeda.",
        },
        {
          number: "03",
          title: "Formatação Monetária",
          description:
            "Uso da API Intl.NumberFormat para números compactos e moedas legíveis.",
        },
        {
          number: "04",
          title: "Indicadores Visuais 24h",
          description:
            "Destaque em verde e vermelho para identificar alta ou queda rapidamente.",
        },
        {
          number: "05",
          title: "Paginação Progressiva",
          description:
            "Carregamento sob demanda de novos lotes de moedas mantendo a tabela leve.",
        },
        {
          number: "06",
          title: "Roteamento & Responsividade",
          description:
            "Rotas dinâmicas com React Router DOM e layout adaptado para desktop e mobile.",
        },
      ],
      specs: [
        { label: "STACK FRONT-END", value: "React + Vite + TypeScript" },
        { label: "ROTEAMENTO", value: "React Router DOM" },
        { label: "ESTILIZAÇÃO", value: "CSS Modules" },
        { label: "INTEGRAÇÃO", value: "CoinCap REST API" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "HOME · /",
        title: "Ranking de Criptomoedas",
        image: `${projectImage}/coin_1.png`,
        description:
          "Tabela desktop com barra de busca, valor de mercado, preço, volume, mudança 24h e paginação.",
      },
      {
        fig: "FIG 03",
        routeLabel: "DETAIL · /detail/[cripto]",
        title: "Detalhes do Ativo",
        image: `${projectImage}/coin_2.png`,
        description:
          "Resumo individual da moeda selecionada com preço, capitalização, volume e variação 24h.",
      },
      {
        fig: "FIG 04",
        routeLabel: "MOBILE · /",
        title: "Layout Responsivo Mobile",
        image: `${projectImage}/coin_3.png`,
        description:
          "Adaptação da tabela em cards verticais para leitura confortável em telas menores.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "code",
        title: "Formatação Nativa com Intl",
        description:
          "Padronizei preços e valores bilionários de market cap com Intl.NumberFormat sem bibliotecas pesadas.",
        result:
          "Números legíveis e consistentes em toda a tabela mantendo o bundle enxuto.",
      },
      {
        number: "DECISÃO 02",
        icon: "zap",
        title: "Paginação por Offset",
        description:
          "Carreguei os ativos em lotes incrementais sob demanda em vez de renderizar centenas de linhas de uma vez.",
        result:
          "Renderização inicial rápida e consumo menor de dados da API externa.",
      },
      {
        number: "DECISÃO 03",
        icon: "layers",
        title: "Hierarquia Visual Financeira",
        description:
          "Combinei fundo escuro de alto contraste com cores semânticas exclusivamente para variação percentual.",
        result:
          "Leitura confortável de indicadores financeiros sem poluição visual.",
      },
    ],
  },
  {
    slug: "voucher-protocol",
    order: "07",
    badgeLabel: "FULL-STACK · SERVER ACTIONS",
    category: "Full-Stack",
    year: 2025,
    title: "Voucher Protocol",
    shortDescription:
      "Sistema full-stack para gerenciar vouchers de Day Use e Hospedagem, autenticação baseada em cookies e criação de contas com perfis administrativos usando Next.js Server Actions, Zod e API própria em Express e Prisma.",
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Cookies-Next",
      "Axios",
      "React-Hook-Form",
      "Zod",
      "Lucide-React",
      "Sonner",
      "Node.js",
      "Express",
      "Prisma",
    ],
    coverImage: `${imagePreview}/voucher-protocol.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    liveUrl: "https://voucher-protocol-frontend.vercel.app",
    liveLabel: "voucher-protocol-frontend.vercel.app",
    repoUrl: "https://github.com/Kaua26323/Voucher-Protocol-Frontend",
    repoLabel: "github.com/Kaua26323/Voucher-Protocol-Frontend",
    about: {
      headline: "Controle rigoroso de vouchers de Day Use e Hospedagem",
      paragraphs: [
        "O Voucher Protocol foi projetado para digitalizar e auditar o controle de vouchers em operações de turismo e hotelaria, substituindo registros manuais sujeitos a erros por um fluxo estruturado de emissão, listagem e exclusão via modais.",
        "O front-end em Next.js utiliza Server Actions, cookies de sessão, React Hook Form, Zod e Sonner para se comunicar via Axios com uma API REST dedicada (Voucher-Protocol-Backend) desenvolvida em Node.js, Express, Prisma e autenticação JWT com controle por perfis.",
      ],
      features: [
        {
          number: "01",
          title: "Day Use & Hospedagem",
          description:
            "Separação clara entre modalidades de voucher em colunas dedicadas no dashboard.",
        },
        {
          number: "02",
          title: "Protocolo via Modal",
          description:
            "Registro rápido de data, status (Completo/Incompleto), tipo e observações sem sair do painel.",
        },
        {
          number: "03",
          title: "Perfis Administrativos",
          description:
            "Criação e gestão de contas com controle de acesso baseado em perfis no back-end.",
        },
        {
          number: "04",
          title: "Next.js Server Actions",
          description:
            "Mutações executadas no servidor integradas à API REST com revalidação automática.",
        },
        {
          number: "05",
          title: "Autenticação JWT + Cookies",
          description:
            "Sessões seguras persistidas em cookies no front-end e validadas com JWT e bcryptjs na API.",
        },
        {
          number: "06",
          title: "Validação Zod + RHF",
          description:
            "Formulários tipados prevenindo registros incompletos com notificações via Sonner.",
        },
      ],
      specs: [
        { label: "FRONT-END", value: "Next.js (Server Actions) + Tailwind" },
        { label: "BACK-END", value: "Node.js + Express + Prisma + JWT" },
        { label: "VALIDAÇÃO", value: "React Hook Form + Zod" },
        { label: "UI & ALERTAS", value: "Lucide-React + Sonner" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "LOGIN · /",
        title: "Acesso Autenticado",
        image: `${projectImage}/voucher_1.png`,
        description:
          "Tela de login com usuário e senha integrada à autenticação JWT e cookies.",
      },
      {
        fig: "FIG 03",
        routeLabel: "DASHBOARD · /dashboard",
        title: "Painel Inicial Vazio",
        image: `${projectImage}/voucher_2.png`,
        description:
          "Estado vazio do dashboard exibindo usuário logado e ação rápida para protocolar.",
      },
      {
        fig: "FIG 04",
        routeLabel: "MODAL · /dashboard",
        title: "Modal de Protocolo",
        image: `${projectImage}/voucher_3.png`,
        description:
          "Formulário modal para cadastrar data, status, tipo do voucher e observações.",
      },
      {
        fig: "FIG 05",
        routeLabel: "DASHBOARD · /dashboard",
        title: "Vouchers Protocolados",
        image: `${projectImage}/voucher_4.png`,
        description:
          "Listagem organizada por Day Use e Hospedagem com data e status de cada registro.",
      },
      {
        fig: "FIG 06",
        routeLabel: "MODAL · /dashboard",
        title: "Detalhes do Voucher",
        image: `${projectImage}/voucher_5.png`,
        description:
          "Inspeção completa com tipo, data, status, descrição, último usuário e exclusão.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "zap",
        title: "Mutações com Server Actions",
        description:
          "Centralizei o protocolo de vouchers e cadastro de contas em Server Actions do Next.js integradas à API.",
        result:
          "Menos boilerplate no cliente e dashboard sempre sincronizado após cada ação.",
      },
      {
        number: "DECISÃO 02",
        icon: "shield",
        title: "API Separada com JWT & Perfis",
        description:
          "Estruturei o back-end dedicado com Express, Prisma, bcryptjs e middlewares de autorização por perfil.",
        result:
          "Maior segurança operacional e rastreabilidade no gerenciamento de contas e vouchers.",
      },
      {
        number: "DECISÃO 03",
        icon: "database",
        title: "Schemas Estritos com Prisma + Zod",
        description:
          "Alinhei as regras do formulário de protocolo no front-end diretamente às restrições do banco de dados.",
        result:
          "Eliminação de lançamentos inconsistentes na rotina de recepção e conferência.",
      },
    ],
  },
  {
    slug: "thoughts",
    order: "08",
    badgeLabel: "FULL-STACK · MVC & MYSQL",
    category: "Full-Stack",
    year: 2026,
    title: "Thoughts",
    shortDescription:
      "Aplicação web full-stack para publicar, buscar, ordenar e gerenciar pensamentos e reflexões. Construída em arquitetura MVC com Node.js, Express, Handlebars, MySQL, Sequelize e autenticação segura com Argon2.",
    techStack: [
      "Node.js",
      "Express",
      "Handlebars",
      "JavaScript",
      "CSS",
      "MySQL",
      "Sequelize",
      "Argon2",
      "Validator",
    ],
    coverImage: `${imagePreview}/thoughts.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    repoUrl: "https://github.com/Kaua26323/Thoughts",
    repoLabel: "github.com/Kaua26323/Thoughts",
    about: {
      headline: "Publicação estruturada de ideias com MVC e MySQL",
      paragraphs: [
        "O Thoughts é uma aplicação web renderizada no servidor (SSR) com Express e Handlebars para compartilhar e organizar pensamentos e reflexões. Usuários autenticados podem criar, editar e excluir suas publicações em um dashboard dedicado, enquanto visitantes exploram o feed com busca e ordenação por mais recentes ou mais antigos.",
        "O back-end segue arquitetura em camadas inspirada em MVC com persistência relacional em MySQL via Sequelize, sessões persistentes, mensagens temporárias com connect-flash e senhas protegidas com hash Argon2.",
      ],
      features: [
        {
          number: "01",
          title: "Autenticação com Argon2",
          description:
            "Cadastro e login seguros utilizando hash Argon2, validação de entrada e sessões persistentes.",
        },
        {
          number: "02",
          title: "CRUD de Pensamentos",
          description:
            "Criação, edição e exclusão de publicações diretamente pelo painel do usuário autenticado.",
        },
        {
          number: "03",
          title: "Busca & Filtragem",
          description:
            "Pesquisa por palavras-chave exibindo a contagem exata de pensamentos encontrados.",
        },
        {
          number: "04",
          title: "Ordenação Dinâmica",
          description:
            "Alternância rápida entre publicações mais recentes, mais antigas e limpeza de filtros.",
        },
        {
          number: "05",
          title: "Tratamento de Erros (Flash)",
          description:
            "Camada de serviço (`catchErrors`) convertendo erros do Sequelize em mensagens amigáveis via Flash.",
        },
        {
          number: "06",
          title: "Persistência MySQL + Sequelize",
          description:
            "Relacionamento estruturado entre usuários e pensamentos usando Sequelize ORM.",
        },
      ],
      specs: [
        { label: "BACK-END", value: "Node.js + Express.js (MVC)" },
        { label: "FRONT-END", value: "Handlebars (SSR) + CSS" },
        { label: "BANCO & ORM", value: "MySQL + Sequelize" },
        { label: "SEGURANÇA", value: "Argon2 + Express-Session + Flash" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "HOME · /",
        title: "Feed de Pensamentos",
        image: `${projectImage}/thought_3.png`,
        description:
          "Listagem pública de pensamentos com campo de busca e ordenação por data.",
      },
      {
        fig: "FIG 03",
        routeLabel: "SEARCH · /?search",
        title: "Resultados de Busca",
        image: `${projectImage}/thought_4.png`,
        description:
          "Filtragem por termo buscado exibindo total de itens encontrados.",
      },
      {
        fig: "FIG 04",
        routeLabel: "DASHBOARD · /dashboard",
        title: "Dashboard do Usuário",
        image: `${projectImage}/thought_5.png`,
        description:
          "Painel autenticado para gerenciar pensamentos próprios com opções de editar e excluir.",
      },
      {
        fig: "FIG 05",
        routeLabel: "CREATE · /dashboard/create",
        title: "Criar Pensamento",
        image: `${projectImage}/thought_6.png`,
        description:
          "Formulário direto para publicar novos pensamentos na conta logada.",
      },
      {
        fig: "FIG 06",
        routeLabel: "LOGIN · /login",
        title: "Tela de Login",
        image: `${projectImage}/thought_1.png`,
        description:
          "Autenticação por e-mail e senha com validação de sessão no servidor.",
      },
      {
        fig: "FIG 07",
        routeLabel: "REGISTER · /register",
        title: "Cadastro de Usuário",
        image: `${projectImage}/thought_2.png`,
        description:
          "Registro de nova conta com confirmação de senha e hashing Argon2.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "shield",
        title: "Normalização de Erros Sequelize + Flash",
        description:
          "Criei a camada `RegisterModel` com o helper `catchErrors` para extrair a primeira mensagem relevante do array de erros do Sequelize.",
        result:
          "Controllers mais limpos e feedback claro em mensagem única para o usuário final.",
      },
      {
        number: "DECISÃO 02",
        icon: "layers",
        title: "Arquitetura MVC em Camadas",
        description:
          "Separei rotas, middlewares de autenticação, controllers, models e views Handlebars em responsabilidades bem definidas.",
        result:
          "Fluxo previsível de requisição e manutenção simplificada de cada módulo.",
      },
      {
        number: "DECISÃO 03",
        icon: "database",
        title: "Segurança de Senhas com Argon2",
        description:
          "Adotei Argon2 para hashing de senhas aliado a sessões armazenadas no servidor com `express-session`.",
        result:
          "Proteção moderna contra ataques de força bruta e sessões persistentes confiáveis.",
      },
    ],
  },
  {
    slug: "agenda-project",
    order: "09",
    badgeLabel: "FULL-STACK · MVC & MONGODB",
    category: "Full-Stack",
    year: 2026,
    title: "Agenda Project",
    shortDescription:
      "Aplicação web full-stack para gerenciamento seguro de contas e contatos pessoais, construída com Express.js, EJS, MongoDB (Mongoose), Webpack, sessões persistidas em banco e proteção CSRF e Helmet.",
    techStack: [
      "Node.js",
      "Express",
      "EJS",
      "JavaScript",
      "MongoDB",
      "Mongoose",
      "Webpack",
      "Babel",
      "CSS",
      "Helmet",
      "CSURF",
      "Bcryptjs",
    ],
    coverImage: `${imagePreview}/agenda-project.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    liveUrl: "https://agendaproject-jo0z.onrender.com",
    liveLabel: "agendaproject-jo0z.onrender.com",
    repoUrl: "https://github.com/Kaua26323/agendaProject",
    repoLabel: "github.com/Kaua26323/agendaProject",
    about: {
      headline: "Gestão segura de contatos com Express, MongoDB e SSR",
      paragraphs: [
        "O Agenda Project é uma aplicação full-stack desenvolvida para centralizar e gerenciar contatos pessoais com autenticação completa. O usuário cria sua conta, acessa sua agenda privada e pode cadastrar, editar e remover contatos com validação no cliente e no servidor.",
        "A aplicação combina Express.js, templates EJS e persistência em MongoDB via Mongoose, reforçada por sessões salvas no próprio banco (`connect-mongo`), proteção contra CSRF (`csurf`), cabeçalhos de segurança com `helmet` e empacotamento front-end com Webpack + Babel.",
      ],
      features: [
        {
          number: "01",
          title: "Autenticação & Sessões MongoDB",
          description:
            "Registro e login com senhas em `bcryptjs` e sessões persistidas via `connect-mongo`.",
        },
        {
          number: "02",
          title: "CRUD Completo de Contatos",
          description:
            "Cadastro, listagem tabular, edição e exclusão de contatos com nome, sobrenome, telefone e e-mail.",
        },
        {
          number: "03",
          title: "Proteção CSRF & Helmet",
          description:
            "Tokens anti-CSRF em formulários (`csurf`) e cabeçalhos HTTP reforçados com `helmet`.",
        },
        {
          number: "04",
          title: "Validação Front & Back",
          description:
            "Classes JavaScript no front-end e `validator` no back-end garantindo dados consistentes.",
        },
        {
          number: "05",
          title: "Build com Webpack + Babel",
          description:
            "Bundle modular dos scripts e estilos do cliente com transpilação para ampla compatibilidade.",
        },
        {
          number: "06",
          title: "Middlewares Globais",
          description:
            "Controle centralizado de rotas autenticadas, mensagens Flash e tratamento de erros.",
        },
      ],
      specs: [
        { label: "BACK-END", value: "Node.js + Express.js + EJS" },
        { label: "BANCO DE DADOS", value: "MongoDB + Mongoose" },
        { label: "SEGURANÇA", value: "Helmet + CSURF + Bcryptjs" },
        { label: "BUILD FRONT", value: "Webpack + Babel + CSS" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "DASHBOARD · /",
        title: "Agenda de Contatos",
        image: `${projectImage}/agenda_1.png`,
        description:
          "Tabela principal exibindo nome, sobrenome, telefone, e-mail e ações de editar e deletar.",
      },
      {
        fig: "FIG 03",
        routeLabel: "CONTACT · /contact",
        title: "Cadastro de Contato",
        image: `${projectImage}/agenda_2.png`,
        description:
          "Formulário protegido por token CSRF para adicionar novos contatos à agenda.",
      },
      {
        fig: "FIG 04",
        routeLabel: "EDIT · /contact/:id",
        title: "Edição de Contato",
        image: `${projectImage}/agenda_5.png`,
        description:
          "Formulário preenchido com os dados atuais do contato para atualização rápida.",
      },
      {
        fig: "FIG 05",
        routeLabel: "REGISTER · /register",
        title: "Cadastro de Conta",
        image: `${projectImage}/agenda_3.png`,
        description:
          "Tela de criação de conta com validação de e-mail e criptografia de senha.",
      },
      {
        fig: "FIG 06",
        routeLabel: "LOGIN · /login",
        title: "Tela de Login",
        image: `${projectImage}/agenda_4.png`,
        description:
          "Acesso autenticado à agenda pessoal com sessão persistida no MongoDB.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "shield",
        title: "Defesa em Profundidade (Helmet + CSURF)",
        description:
          "Adicionei middlewares globais de proteção CSRF e cabeçalhos de segurança antes de expor rotas de mutação.",
        result:
          "Formulários protegidos contra requisições forjadas e maior segurança em produção.",
      },
      {
        number: "DECISÃO 02",
        icon: "database",
        title: "Sessões Persistidas no MongoDB",
        description:
          "Armazenei sessões com `connect-mongo` em vez de manter apenas em memória do processo Node.",
        result:
          "Autenticação estável mesmo após reinícios do servidor no deploy em produção.",
      },
      {
        number: "DECISÃO 03",
        icon: "code",
        title: "Pipeline Front-end com Webpack & Babel",
        description:
          "Estruturei classes de validação modularizadas no cliente empacotadas via Webpack.",
        result:
          "Feedback imediato no formulário aliado à validação definitiva no servidor.",
      },
    ],
  },
  {
    slug: "vault-invest",
    order: "10",
    badgeLabel: "FRONT-END · SPA & TESTES",
    category: "Front-End",
    year: 2026,
    title: "VaultInvest",
    shortDescription:
      "SPA em React 19, TypeScript e Vite para consultar e monitorar criptomoedas via CoinGecko API. Evolução do CryptoCoin com testes automatizados (Vitest + Testing Library), favoritos em batch, tratamento de Rate Limit (HTTP 429) e arquitetura em camadas.",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "CSS Modules",
      "Lucide-React",
      "Sonner",
      "Vitest",
      "Testing Library",
    ],
    coverImage: `${imagePreview}/vault-invest.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    liveUrl: "https://vault-invest.vercel.app",
    liveLabel: "vault-invest.vercel.app",
    repoUrl: "https://github.com/Kaua26323/VaultInvest",
    repoLabel: "github.com/Kaua26323/VaultInvest",
    about: {
      headline: "Monitoramento cripto com testes automatizados e resiliência de API",
      paragraphs: [
        "O VaultInvest representa uma evolução completa em relação ao CryptoCoin: reestruturado com separação clara de responsabilidades (`service/`, `hooks/`, `types/`, `utils/`), migrado para a CoinGecko API e equipado com suíte abrangente de testes unitários e de interface usando Vitest e React Testing Library.",
        "Além de consulta paginada, busca e detalhes de cada ativo, a aplicação conta com dashboard de favoritos persistido em `localStorage` via hook customizado (`useFavorites`), requisições em lote (batch fetching) para economizar cota de API e tratamento explícito para erro HTTP 429 (Rate Limiting) e limites de armazenamento do navegador (`QuotaExceededError`).",
      ],
      features: [
        {
          number: "01",
          title: "Testes & Cobertura (Vitest)",
          description:
            "Testes unitários e de UI com Vitest e Testing Library cobrindo hooks, busca, paginação e limites de storage.",
        },
        {
          number: "02",
          title: "Favoritos & Batch Fetching",
          description:
            "Hook `useFavorites` com `localStorage` buscando todas as moedas salvas em uma única requisição na CoinGecko.",
        },
        {
          number: "03",
          title: "Resiliência HTTP 429",
          description:
            "Tratamento dedicado para Rate Limiting da API e `QuotaExceededError` com alertas elegantes via Sonner.",
        },
        {
          number: "04",
          title: "Paginação & Busca",
          description:
            "Navegação paginada entre rankings de ativos e pesquisa rápida por moeda.",
        },
        {
          number: "05",
          title: "Detalhes da Criptomoeda",
          description:
            "Página dedicada exibindo preço, market cap, volume, variação 24h e ação de favoritar.",
        },
        {
          number: "06",
          title: "Arquitetura Desacoplada & SEO",
          description:
            "Camada HTTP isolada em `src/service/`, utilitários puros de formatação e HTML semântico otimizado.",
        },
      ],
      specs: [
        { label: "STACK FRONT-END", value: "React 19 + TypeScript + Vite" },
        { label: "ROTEAMENTO & UI", value: "React Router + CSS Modules + Sonner" },
        { label: "QUALIDADE", value: "Vitest + React Testing Library" },
        { label: "INTEGRAÇÃO", value: "CoinGecko API (Batch + 429 Guard)" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "HOME · /",
        title: "Ranking & Paginação",
        image: `${projectImage}/vault_1.png`,
        description:
          "Tabela principal com busca, Market Cap, Price, Volume, variação 24h e paginação numérica.",
      },
      {
        fig: "FIG 03",
        routeLabel: "DETAIL · /detail/[coin]",
        title: "Detalhes & Favoritar",
        image: `${projectImage}/vault_2.png`,
        description:
          "Visão individual do ativo com indicadores formatados e botão para salvar nos favoritos.",
      },
      {
        fig: "FIG 04",
        routeLabel: "DETAIL · /detail/[coin]",
        title: "Estado Favoritado",
        image: `${projectImage}/vault_3.png`,
        description:
          "Feedback visual imediato permitindo remover o ativo da lista de favoritos com um clique.",
      },
      {
        fig: "FIG 05",
        routeLabel: "FAVORITES · /favorites",
        title: "Painel de Favoritos",
        image: `${projectImage}/vault_4.png`,
        description:
          "Tela dedicada aos ativos salvos com estado vazio amigável e atalho para explorar moedas.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "shield",
        title: "Suíte de Testes com Vitest + RTL",
        description:
          "Introduzi testes unitários de hooks customizados e testes de componentes com relatório de cobertura (`test:coverage`).",
        result:
          "Refatorações seguras e garantia contínua contra regressões na busca, paginação e persistência local.",
      },
      {
        number: "DECISÃO 02",
        icon: "zap",
        title: "Batch Fetching & Guarda de Rate Limit",
        description:
          "Agrupei múltiplos IDs de favoritos em uma única chamada à CoinGecko API e tratei explicitamente respostas HTTP 429.",
        result:
          "Menor tráfego de rede e experiência transparente ao usuário mesmo sob limites da API pública.",
      },
      {
        number: "DECISÃO 03",
        icon: "layers",
        title: "Desacoplamento Inspirado em Clean Architecture",
        description:
          "Isolei serviços HTTP, hooks de estado, tipos e formatadores puros em módulos independentes da camada visual.",
        result:
          "Código mais legível, testável e fácil de evoluir em comparação à primeira versão (CryptoCoin).",
      },
    ],
  },
  {
    slug: "mindflow",
    order: "11",
    badgeLabel: "FULL-STACK · CLEAN ARCH",
    category: "Full-Stack",
    year: 2026,
    title: "MindFlow",
    shortDescription:
      "Aplicação web full-stack para gestão estruturada de pensamentos, publicações e favoritos, construída com foco em Clean Architecture, princípios S.O.L.I.D., Express 5, TypeScript, Drizzle ORM, PostgreSQL e 3 camadas de testes automatizados.",
    techStack: [
      "Node.js",
      "Express",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "Handlebars",
      "Tailwind CSS",
      "Zod",
      "Argon2",
      "Vitest",
      "Supertest",
      "Playwright",
      "Docker",
    ],
    coverImage: `${imagePreview}/mindflow.png`,
    coverCaption: DEFAULT_COVER_CAPTION,
    liveUrl: "https://mindflow-ohhi.onrender.com",
    liveLabel: "mindflow-ohhi.onrender.com",
    repoUrl: "https://github.com/Kaua26323/MindFlow",
    repoLabel: "github.com/Kaua26323/MindFlow",
    about: {
      headline: "Clean Architecture, S.O.L.I.D. e testes ponta a ponta",
      paragraphs: [
        "O MindFlow é uma aplicação full-stack desenvolvida para gerenciar publicações, ideias e favoritos com engenharia voltada à escalabilidade e manutenibilidade. Toda a regra de negócio vive isolada em Use Cases atômicos desacoplados de frameworks, seguindo Clean Architecture e princípios S.O.L.I.D. com padrões Adapter, Repository e Factory.",
        "A interface SSR combina Express 5, Handlebars e Tailwind CSS v4, apoiada por PostgreSQL + Drizzle ORM, sessões persistentes (`connect-pg-simple`), proteção CSRF, hash Argon2, validação com Zod e cobertura em três níveis: testes unitários (Vitest), integração HTTP (Supertest) e End-to-End (Playwright).",
      ],
      features: [
        {
          number: "01",
          title: "Clean Architecture & S.O.L.I.D.",
          description:
            "Domínio e Use Cases isolados com padrões Adapter (Zod/Argon2), Repository e Factory.",
        },
        {
          number: "02",
          title: "3 Camadas de Testes",
          description:
            "Testes unitários (Vitest), integração HTTP com banco de teste (Supertest) e E2E (Playwright).",
        },
        {
          number: "03",
          title: "Autenticação Argon2 + CSRF",
          description:
            "Sessões persistidas no PostgreSQL (`connect-pg-simple`), hashing Argon2 e defesa anti-CSRF.",
        },
        {
          number: "04",
          title: "CRUD & Dashboard Paginado",
          description:
            "Criação, edição, busca interna, contador de posts e exclusão de publicações no painel.",
        },
        {
          number: "05",
          title: "Sistema de Favoritos",
          description:
            "Salve publicações da comunidade para consulta rápida em uma página dedicada com paginação.",
        },
        {
          number: "06",
          title: "Drizzle ORM + Docker Compose",
          description:
            "Banco PostgreSQL tipado com migrations Drizzle e ambientes de dev/teste isolados via Docker.",
        },
      ],
      specs: [
        { label: "BACK-END", value: "Node.js + Express 5 + TypeScript" },
        { label: "BANCO & ORM", value: "PostgreSQL + Drizzle ORM + Docker" },
        { label: "FRONT-END", value: "Handlebars (SSR) + Tailwind CSS v4" },
        { label: "TESTES", value: "Vitest + Supertest + Playwright" },
      ],
    },
    gallery: [
      {
        fig: "FIG 02",
        routeLabel: "HOME · /",
        title: "Feed de Publicações",
        image: `${projectImage}/mindflow_3.png`,
        description:
          "Listagem principal com busca, ordenação por data e botão de favoritar em cada post.",
      },
      {
        fig: "FIG 03",
        routeLabel: "DASHBOARD · /dashboard",
        title: "Painel do Usuário",
        image: `${projectImage}/mindflow_4.png`,
        description:
          "Gestão dos próprios posts com contador total, busca interna, paginação, edição e exclusão.",
      },
      {
        fig: "FIG 04",
        routeLabel: "FAVORITES · /favorites",
        title: "Meus Favoritos",
        image: `${projectImage}/mindflow_5.png`,
        description:
          "Lista paginada de publicações favoritadas com remoção rápida e link para o feed.",
      },
      {
        fig: "FIG 05",
        routeLabel: "REGISTER · /register",
        title: "Criação de Conta",
        image: `${projectImage}/mindflow_1.png`,
        description:
          "Cadastro validado com Zod, senha criptografada via Argon2 e proteção CSRF.",
      },
      {
        fig: "FIG 06",
        routeLabel: "LOGIN · /login",
        title: "Tela de Login",
        image: `${projectImage}/mindflow_2.png`,
        description:
          "Autenticação limpa baseada em sessão persistente armazenada no PostgreSQL.",
      },
    ],
    decisions: [
      {
        number: "DECISÃO 01",
        icon: "layers",
        title: "Clean Architecture com Ports & Adapters",
        description:
          "Abstraí validação (Zod), hashing (Argon2) e persistência (Drizzle) atrás de contratos (`ports` e `repositories`) injetados por Factories.",
        result:
          "Regras de negócio 100% independentes de bibliotecas externas e triviais de testar com mocks.",
      },
      {
        number: "DECISÃO 02",
        icon: "shield",
        title: "Pirâmide Completa de Testes",
        description:
          "Implementei Vitest para regras isoladas, Supertest contra banco Dockerizado e Playwright para fluxos reais no navegador.",
        result:
          "Alta confiança em cada deploy, validando desde contratos internos até autenticação e CSRF no browser.",
      },
      {
        number: "DECISÃO 03",
        icon: "database",
        title: "PostgreSQL + Drizzle ORM + Sessões Persistentes",
        description:
          "Combinei queries tipadas com Drizzle ORM e armazenamento de sessão no PostgreSQL (`connect-pg-simple`).",
        result:
          "Performance consistente, segurança de tipos de ponta a ponta e sessões resilientes em produção.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
}

export type Lang = 'en' | 'es';

export const LANGS: Lang[] = ['en', 'es'];

export const t = {
  en: {
    htmlLang: 'en',
    meta: {
      title: 'Codigo Once — Engineering & AI consultancy',
      description:
        'A technology consultancy shipping AI, blockchain, and cloud systems — from proof of concept to production. Based in Chile, working globally.',
    },
    nav: {
      brand: 'Codigo Once',
      services: 'Services',
      how: 'How we work',
      clients: 'Work',
      contact: 'Contact',
      switchLang: 'ES',
      switchLangHref: '/es/',
    },
    hero: {
      eyebrow: 'Engineering · AI · Cloud',
      headline: 'Engineering teams that ship.',
      lede:
        'Codigo Once is a boutique technology consultancy. We design, build, and operate AI, blockchain, and cloud systems — so your team can focus on the product.',
      primary: 'Start a project',
      secondary: 'See our work',
    },
    services: {
      label: '01 — Services',
      title: 'What we do',
      items: [
        {
          title: 'AI systems',
          copy:
            'Agentic AI, LLM integrations, decentralized inference, and production-grade workflows across OpenAI, Anthropic, Gemini, Grok, and open models.',
        },
        {
          title: 'Cloud & platform',
          copy:
            'Multi-cloud architecture (GCP, AWS, Cloudflare), Infrastructure as Code, Kubernetes, and CI/CD that lets you deploy with confidence.',
        },
        {
          title: 'Software engineering',
          copy:
            'Full-stack product development in Rust, TypeScript, and Python. APIs, integrations, and modernization of legacy stacks.',
        },
        {
          title: 'Blockchain & crypto',
          copy:
            'Blockchain-integrated products, smart contracts, and onchain payments (including Coinbase x402) — with the security posture of enterprise banking.',
        },
      ],
    },
    how: {
      label: '02 — How we work',
      title: 'A small, senior team — embedded with yours.',
      steps: [
        {
          n: '01',
          title: 'Discover',
          copy:
            'One week. We map the problem, the constraints, and the shortest path to a working system. You get an architecture doc and a phased plan.',
        },
        {
          n: '02',
          title: 'Build',
          copy:
            'We embed with your team (or operate standalone). Weekly shipped increments, full transparency on scope and trade-offs, zero agency theater.',
        },
        {
          n: '03',
          title: 'Operate',
          copy:
            'We hand over a system your team can run — with observability, runbooks, and IaC. Ongoing support available by retainer.',
        },
      ],
    },
    clients: {
      label: '03 — Work',
      title: 'What we are building right now',
      items: [
        {
          name: 'dcSpark',
          tag: 'Decentralized AI',
          copy:
            'Shipping Shinkai — a decentralized AI agent creator with a libp2p network between nodes, Coinbase x402 payments, and provider compatibility layers for Ollama, Anthropic, OpenAI, Grok, and Gemini. Also building the Shinkai App Store and MCP Dockmaster.',
          url: 'https://shinkai.com',
        },
        {
          name: 'AgentLayer',
          tag: 'Enterprise AI',
          copy:
            'Engineering partner on AgentLayer — an enterprise-ready marketplace of certified AI agents for concrete business outcomes: competitive intelligence, financial audit, lead generation, ticketing, logistics tracking. We build the agents and integrate them with ERP, CRM, and data warehouses without breaking existing workflows — measured by ROI, not hype.',
          url: 'https://agentlayer.cl',
        },
        {
          name: 'Midnight City',
          tag: 'AI simulation',
          copy:
            'Technology partner for Midnight City — a dynamic 2D AI simulation platform where users explore stories, characters, and locations brought to life by AI.',
          url: 'https://midnight.city',
        },
        {
          name: 'Threshold',
          tag: 'In-house',
          copy:
            'Our own product. An AI running coach that uses Strava training and Oura recovery data as context to give runners adaptive, day-to-day guidance instead of static plans.',
          url: 'https://threshold.codigoonce.com',
        },
      ],
    },
    industries: {
      label: '04 — Industries',
      title: 'Where we have shipped',
      items: [
        {
          title: 'Banking & finance',
          copy:
            'Enterprise architectures and compliance frameworks (ISO 27001) for clients including BCI and CGE.',
        },
        {
          title: 'Retail & logistics',
          copy:
            'Workflow automation, e-commerce, real-time tracking, and route optimization — deployed with COPEC and other enterprise operators.',
        },
        {
          title: 'AI & blockchain',
          copy:
            'Decentralized AI platforms, smart contract systems, and onchain payment rails running in production.',
        },
        {
          title: 'Media & publishing',
          copy:
            'Classifieds platforms, electronic payments, and SAP integration for large publishers (El Mercurio, Megamedia).',
        },
      ],
    },
    contact: {
      label: '05 — Get in touch',
      title: 'Have a problem worth solving?',
      copy: 'We work with a small number of clients at a time. Tell us about yours.',
      cta: 'contacto@codigoonce.com',
      linkedin: 'LinkedIn',
      linkedinHref: 'https://www.linkedin.com/in/guillermovalin/',
    },
    footer: {
      tagline: 'Codigo Once · Santiago, Chile',
      copy: 'Codigo Once SpA',
    },
  },
  es: {
    htmlLang: 'es',
    meta: {
      title: 'Codigo Once — Consultoría de Ingeniería e IA',
      description:
        'Consultoría tecnológica que construye sistemas de IA, blockchain y nube — desde la prueba de concepto hasta producción. Con base en Chile, trabajando globalmente.',
    },
    nav: {
      brand: 'Codigo Once',
      services: 'Servicios',
      how: 'Cómo trabajamos',
      clients: 'Trabajo',
      contact: 'Contacto',
      switchLang: 'EN',
      switchLangHref: '/',
    },
    hero: {
      eyebrow: 'Ingeniería · IA · Nube',
      headline: 'Equipos de ingeniería que entregan.',
      lede:
        'Codigo Once es una consultora tecnológica boutique. Diseñamos, construimos y operamos sistemas de IA, blockchain y nube — para que tu equipo se concentre en el producto.',
      primary: 'Iniciar un proyecto',
      secondary: 'Ver nuestro trabajo',
    },
    services: {
      label: '01 — Servicios',
      title: 'Lo que hacemos',
      items: [
        {
          title: 'Sistemas de IA',
          copy:
            'IA agéntica, integraciones con LLM, inferencia descentralizada y flujos productivos sobre OpenAI, Anthropic, Gemini, Grok y modelos open source.',
        },
        {
          title: 'Nube y plataforma',
          copy:
            'Arquitectura multi-nube (GCP, AWS, Cloudflare), Infrastructure as Code, Kubernetes y CI/CD para desplegar con confianza.',
        },
        {
          title: 'Ingeniería de software',
          copy:
            'Desarrollo full-stack en Rust, TypeScript y Python. APIs, integraciones y modernización de sistemas legacy.',
        },
        {
          title: 'Blockchain y cripto',
          copy:
            'Productos integrados con blockchain, contratos inteligentes y pagos on-chain (incluyendo Coinbase x402) — con la postura de seguridad de la banca empresarial.',
        },
      ],
    },
    how: {
      label: '02 — Cómo trabajamos',
      title: 'Un equipo pequeño y senior — embebido con el tuyo.',
      steps: [
        {
          n: '01',
          title: 'Descubrir',
          copy:
            'Una semana. Mapeamos el problema, las restricciones y el camino más corto a un sistema que funciona. Recibes un documento de arquitectura y un plan por fases.',
        },
        {
          n: '02',
          title: 'Construir',
          copy:
            'Nos embebemos con tu equipo (u operamos de forma autónoma). Entregas semanales, transparencia total en alcance y trade-offs, sin teatro de agencia.',
        },
        {
          n: '03',
          title: 'Operar',
          copy:
            'Entregamos un sistema que tu equipo puede operar — con observabilidad, runbooks e IaC. Soporte continuo disponible por retainer.',
        },
      ],
    },
    clients: {
      label: '03 — Trabajo',
      title: 'Lo que estamos construyendo ahora',
      items: [
        {
          name: 'dcSpark',
          tag: 'IA descentralizada',
          copy:
            'Construimos Shinkai — un creador descentralizado de agentes de IA con red libp2p entre nodos, pagos Coinbase x402 y capas de compatibilidad con Ollama, Anthropic, OpenAI, Grok y Gemini. También la Shinkai App Store y MCP Dockmaster.',
          url: 'https://shinkai.com',
        },
        {
          name: 'AgentLayer',
          tag: 'IA empresarial',
          copy:
            'Partner de ingeniería en AgentLayer — un marketplace de agentes de IA listos para empresa, certificados para resultados de negocio concretos: inteligencia competitiva, auditoría financiera, lead generation, ticketing, tracking de despachos. Construimos los agentes e integramos con ERP, CRM y data warehouses sin romper los flujos actuales — medidos por ROI, no por hype.',
          url: 'https://agentlayer.cl',
        },
        {
          name: 'Midnight City',
          tag: 'Simulación IA',
          copy:
            'Partner tecnológico de Midnight City — una plataforma dinámica de simulación 2D donde los usuarios exploran historias, personajes y lugares cobrados vida por IA.',
          url: 'https://midnight.city',
        },
        {
          name: 'Threshold',
          tag: 'Producto propio',
          copy:
            'Nuestro propio producto. Un coach de running con IA que usa tus entrenamientos de Strava y datos de recuperación de Oura como contexto para entregar guía adaptativa día a día, en vez de planes estáticos.',
          url: 'https://threshold.codigoonce.com',
        },
      ],
    },
    industries: {
      label: '04 — Industrias',
      title: 'Donde hemos entregado',
      items: [
        {
          title: 'Banca y finanzas',
          copy:
            'Arquitecturas empresariales y marcos de cumplimiento (ISO 27001) para clientes como BCI y CGE.',
        },
        {
          title: 'Retail y logística',
          copy:
            'Automatización de flujos, e-commerce, tracking en tiempo real y optimización de rutas — desplegado con COPEC y otros operadores empresariales.',
        },
        {
          title: 'IA y blockchain',
          copy:
            'Plataformas de IA descentralizada, sistemas de contratos inteligentes y rieles de pago on-chain en producción.',
        },
        {
          title: 'Medios y editoriales',
          copy:
            'Plataformas de clasificados, pagos electrónicos e integración SAP para grandes editoriales (El Mercurio, Megamedia).',
        },
      ],
    },
    contact: {
      label: '05 — Contáctanos',
      title: '¿Tienes un problema que vale la pena resolver?',
      copy: 'Trabajamos con un número reducido de clientes a la vez. Cuéntanos sobre el tuyo.',
      cta: 'contacto@codigoonce.com',
      linkedin: 'LinkedIn',
      linkedinHref: 'https://www.linkedin.com/in/guillermovalin/',
    },
    footer: {
      tagline: 'Codigo Once · Santiago, Chile',
      copy: 'Codigo Once SpA',
    },
  },
} as const;

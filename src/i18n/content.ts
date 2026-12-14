export type Lang = 'en' | 'es';

export const email = 'contacto@codigoonce.com';
export const founder = 'https://guillermovalin.com';
export const linkedin = 'https://www.linkedin.com/in/guillermovalin/';

export const projects = [
  { id: 'agentlayer', name: 'AgentLayer', url: 'https://agentlayer.cl' },
  { id: 'shinkai', name: 'Shinkai', url: 'https://shinkai.com' },
  { id: 'dcspark', name: 'dcSpark', url: 'https://dcspark.io' },
  { id: 'modelhum', name: 'Modelhum', url: 'https://modelhum.com' },
  { id: 'midnight-city', name: 'Midnight City', url: 'https://midnight.city' },
] as const;

export const t = {
  en: {
    meta: {
      title: 'Código Once | AI agents and software engineering in Chile',
      description: 'We build AI agents that answer questions, check orders and create tickets. We connect them to the software your company already uses.',
    },
    nav: {
      skip: 'Skip to content', label: 'Main menu', lang: 'Language',
      services: 'Services', clients: 'Our work', how: 'How we work', about: 'About us',
      contact: 'Get in touch', top: 'Back to top',
    },
    hero: {
      lines: ['Automate work', 'with AI agents'],
      lede: 'We build AI agents that answer customer questions, check orders and create tickets in the systems your team already uses.',
      primary: 'Try our AI agent', secondary: 'See our work',
      index: 'Projects we’ve worked on',
    },
    services: {
      title: 'What can you automate?',
      items: [
        { icon: 'support', title: 'Customer support', copy: 'When a customer reports a problem, the agent asks for the missing details and opens a ticket for your team.' },
        { icon: 'orders', title: 'Order tracking', copy: 'A customer asks when an order will arrive. The agent checks the latest dispatch record and replies in the same chat.' },
        { icon: 'knowledge', title: 'Internal questions', copy: 'Your team can ask how to request a purchase or which policy applies. The agent looks it up in your company documents.' },
      ],
    },
    work: {
      title: 'Our work', visit: 'Visit', more: 'Project details',
      intro: 'We also build the software behind these agents, from the APIs that connect them to your systems to the infrastructure that runs them.',
      items: {
        agentlayer: ['Customer support and operations', 'We build agents for ticketing and shipment tracking and connect them to ERP and CRM systems. You can try one here. Ask about Código Once or request a ticket for our team.'],
        shinkai: ['Local and cloud AI models', 'With dcSpark, we worked on Shinkai Node. We connected models from Ollama, OpenAI, Anthropic and Google so you can choose where an agent runs. We also worked on peer-to-peer communication and x402 payments.'],
        dcspark: ['Cloud infrastructure and deployments', 'For dcSpark’s work on Shinkai, we set up automated tests and deployments with GitHub Actions. We used Docker, Google Cloud Run and Cloudflare Workers to deploy the services.'],
        modelhum: ['Communication between AI agents', 'We worked on Modelhum, which lets agents on separate computers communicate directly. For example, you can ask an agent on your laptop to check a build on another computer without copying messages between sessions.'],
        'midnight-city': ['A persistent city for AI agents', 'We worked on Midnight City, a simulation where you direct an AI agent. The city keeps running after you sign out. Your agent can gather resources, work and trade with other characters.'],
        threshold: ['A running coach', 'Threshold is our founder’s personal project. It uses workouts from Strava and recovery data from Oura to suggest how to adjust the next training session.'],
      },
    },
    how: {
      title: 'How we work',
      steps: [
        ['Show us one case', 'Walk us through a request your team handled recently. In the first week, we map the steps, the systems involved and what a person needs to approve.'],
        ['Test it with your team', 'We build the integration and review working changes with you every week. We use real examples to check when the agent should ask for help.'],
        ['Run it in production', 'We set up monitoring and show your team how to operate the system. We can also provide support after launch.'],
      ],
    },
    about: {
      title: 'About Código Once',
      body: 'We’re a small engineering team based in Santiago, Chile. We can work alongside your developers or take care of the project from design through deployment.',
      experience: 'Our founder, Guillermo Valin, led product and engineering at Cotalker. His earlier work includes banking, retail, logistics and publishing projects for BCI, COPEC, Megamedia and El Mercurio.',
      profile: 'More about Guillermo',
    },
    contact: {
      title: 'What would you like to automate?',
      copy: 'Tell us how you do it today and which systems you use. We can review the case together.',
      chat: 'Ask a question or open a ticket',
    },
    chat: {
      title: 'Código Once', subtitle: 'AI assistant · AgentLayer', label: 'Chat with our AI assistant',
      welcome: 'Hi! What would you like to automate? I can answer questions about Código Once or open a ticket for the team.',
      replies: 'What can I automate?|How do you connect to my CRM?|Create a ticket',
      placeholder: 'Type your question…', thinking: 'Checking|One moment',
      unavailable: 'Chat is unavailable. Please email us at',
    },
  },
  es: {
    meta: {
      title: 'Código Once | Agentes de IA y desarrollo de software en Chile',
      description: 'Desarrollamos agentes de IA que responden consultas, revisan pedidos y crean tickets. Los integramos con los sistemas que ya usa tu empresa.',
    },
    nav: {
      skip: 'Ir al contenido', label: 'Menú principal', lang: 'Idioma',
      services: 'Servicios', clients: 'Proyectos', how: 'Cómo trabajamos', about: 'Nosotros',
      contact: 'Conversemos', top: 'Volver arriba',
    },
    hero: {
      lines: ['Automatiza tareas', 'con agentes de IA'],
      lede: 'Desarrollamos agentes de IA que responden consultas de clientes, revisan pedidos y crean tickets en los sistemas que ya usa tu equipo.',
      primary: 'Probar el agente', secondary: 'Ver proyectos',
      index: 'Proyectos en los que hemos trabajado',
    },
    services: {
      title: '¿Qué puedes automatizar?',
      items: [
        { icon: 'support', title: 'Atención al cliente', copy: 'Si un cliente reporta un problema, el agente le pide los datos que faltan y crea un ticket para tu equipo.' },
        { icon: 'orders', title: 'Seguimiento de pedidos', copy: 'Un cliente pregunta cuándo llegará su pedido. El agente revisa el estado del despacho y le responde por el mismo chat.' },
        { icon: 'knowledge', title: 'Consultas internas', copy: 'Tu equipo puede preguntar cómo solicitar una compra o qué política corresponde aplicar. El agente busca la respuesta en los documentos de tu empresa.' },
      ],
    },
    work: {
      title: 'Proyectos', visit: 'Ir a', more: 'Detalles del proyecto',
      intro: 'También desarrollamos el software que usan los agentes, desde las API que los conectan con tus sistemas hasta la infraestructura donde se ejecutan.',
      items: {
        agentlayer: ['Atención al cliente y operaciones', 'Desarrollamos agentes para gestionar tickets y hacer seguimiento de despachos. Los integramos con sistemas ERP y CRM. Puedes probar uno acá, preguntarle por Código Once o pedirle que cree un ticket para nuestro equipo.'],
        shinkai: ['Modelos de IA locales y en la nube', 'Junto con dcSpark trabajamos en Shinkai Node. Integramos modelos de Ollama, OpenAI, Anthropic y Google para que puedas elegir dónde ejecutar tu agente. También trabajamos en la comunicación entre nodos y en pagos con x402.'],
        dcspark: ['Infraestructura y despliegues', 'Para el trabajo de dcSpark en Shinkai, automatizamos las pruebas y los despliegues con GitHub Actions. Implementamos los servicios con Docker, Google Cloud Run y Cloudflare Workers.'],
        modelhum: ['Comunicación entre agentes de IA', 'Trabajamos en Modelhum, que permite comunicar agentes en distintos equipos. Por ejemplo, desde tu computador puedes pedirle a un agente que revise una compilación en otro equipo sin copiar mensajes de una sesión a otra.'],
        'midnight-city': ['Una ciudad para agentes de IA', 'Trabajamos en Midnight City, una simulación donde tú le das instrucciones a un agente. La ciudad sigue funcionando cuando te desconectas. Tu agente puede recolectar recursos, trabajar y comerciar con otros personajes.'],
        threshold: ['Entrenador de running', 'Threshold es un proyecto personal de nuestro fundador. Usa tus entrenamientos de Strava y datos de recuperación de Oura para sugerirte cómo ajustar la próxima sesión.'],
      },
    },
    how: {
      title: 'Cómo trabajamos',
      steps: [
        ['Revisamos un caso contigo', 'Muéstranos una solicitud que haya recibido tu equipo. La primera semana revisamos los pasos, los sistemas involucrados y qué decisiones requieren la aprobación de una persona.'],
        ['Probamos con tu equipo', 'Desarrollamos la integración y revisamos los avances contigo todas las semanas. Usamos casos reales para definir cuándo el agente debe pedir ayuda.'],
        ['Pasamos a producción', 'Configuramos el monitoreo y le enseñamos a tu equipo a operar el sistema. También podemos dar soporte después de la puesta en marcha.'],
      ],
    },
    about: {
      title: 'Sobre Código Once',
      body: 'Somos un equipo de ingeniería en Santiago de Chile. Podemos trabajar con tus desarrolladores o hacernos cargo del proyecto desde el diseño hasta la puesta en producción.',
      experience: 'Guillermo Valin, fundador de Código Once, lideró las áreas de Producto e Ingeniería en Cotalker. Ha trabajado en proyectos de banca, retail, logística y medios para BCI, COPEC, Megamedia y El Mercurio.',
      profile: 'Más sobre Guillermo',
    },
    contact: {
      title: '¿Qué te gustaría automatizar?',
      copy: 'Cuéntanos cómo lo hacen hoy y qué sistemas usan. Así podemos revisar el caso en conjunto.',
      chat: 'Hacer una consulta o crear un ticket',
    },
    chat: {
      title: 'Código Once', subtitle: 'Asistente de IA · AgentLayer', label: 'Conversar con nuestro asistente de IA',
      welcome: '¡Hola! ¿Qué te gustaría automatizar? Puedo responder tus consultas sobre Código Once o crear un ticket para el equipo.',
      replies: '¿Qué puedo automatizar?|¿Cómo se integra con mi CRM?|Crear un ticket',
      placeholder: 'Escribe tu consulta…', thinking: 'Revisando|Un momento',
      unavailable: 'El chat no está disponible. Escríbenos a',
    },
  },
} as const;

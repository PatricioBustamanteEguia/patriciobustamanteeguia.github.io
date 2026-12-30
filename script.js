// ===== INTERNACIONALIZACIÓN (i18n: ES / EN) =====
const translations = {
    es: {
        // Nav
        "nav.home": "Inicio",
        "nav.about": "Sobre Mí",
        "nav.experience": "Experiencia",
        "nav.skills": "Habilidades",
        "nav.projects": "Casos de Estudio",
        "nav.certifications": "Certificaciones",
        "nav.contact": "Contacto",
        "nav.lang_btn_aria": "Cambiar idioma a inglés",
        "nav.lang_btn_title": "Switch to English",

        // Hero
        "hero.badge": "Disponible para nuevas oportunidades",
        "hero.badge_aria": "Estado: Disponible para nuevas oportunidades",
        "hero.role": "AI Product Designer | UX/UI | Diseño productos digitales con IA generativa, manteniendo a las personas en control | Figma · Gemini · Claude",
        "hero.desc": "Conecto metodologías centradas en las personas con capacidades de IA generativa para crear interfaces inteligentes y dar vida a nuevas ideas.",
        "hero.cta_projects": "Ver Casos de Estudio ↓",
        "hero.cta_cv": "Ver CV en PDF ↗",
        "hero.cta_cv_aria": "Ver CV en PDF (abre en nueva pestaña)",

        // Sobre Mí
        "about.badge": "Perfil Profesional",
        "about.title": "Sobre Mí",
        "about.desc": "AI Product Designer especializado en unir UX/UI con IA generativa. Diseño productos SaaS y ecosistemas digitales complejos: defino las reglas de negocio, creo interfaces intuitivas y las llevo a prototipos funcionales. Trabajo con la suite de IA de Google y con Figma, y mi base en psicología y diseño multimedia me ayuda a entender a las personas detrás de cada pantalla.",

        // Experiencia
        "exp.badge": "Trayectoria Profesional",
        "exp.title": "Experiencia",
        "exp.subtitle": "Diseño de producto e interfaces en organizaciones que construyen desde cero.",
        "exp.present": "2024 — Presente",
        "exp.r1_role": "AI Product Designer",
        "exp.r1_b1": "Diseño de producto y arquitectura de interacción para plataforma de automatización de diseño.",
        "exp.r1_b2": "Conceptualización de flujos con agentes secuenciales y componentes de supervisión <em>Human-in-the-Loop</em> (HITL).",
        "exp.r1_b3": "Prototipado interactivo de alta fidelidad para validación funcional.",
        "exp.r2_role": "Product UX Architect",
        "exp.r2_b1": "Diseño integral de experiencia Mobile-First y arquitectura de flujos de onboarding y match.",
        "exp.r2_b2": "Integración de normativas de tenencia responsable (Ley 21.020) en el journey del usuario.",
        "exp.r2_b3": "Exploración e integración de modelos de asistencia de IA mediante Google AI Studio.",
        "exp.r3_role": "Diseñador UX/UI & Product Specialist",
        "exp.r3_b1": "Liderazgo de diseño en múltiples proyectos de software y plataformas web bajo metodología Scrum.",
        "exp.r3_b2": "Creación y mantenimiento de sistemas de diseño en Figma para acelerar el handoff a ingeniería.",
        "exp.r3_b3": "Discovery de usuarios, wireframing y prototipado interactivo de flujos complejos.",

        // Habilidades
        "about.stat1": "casos de estudio",
        "about.stat2": "credenciales verificadas",
        "about.stat3": "horas de formación UX/UI",
        "process.badge": "Mi Proceso",
        "process.title": "Cómo Diseño",
        "process.subtitle": "Design Thinking guía cada caso de estudio. Lo combino con marcos ágiles y estándares de usabilidad según lo que pide el proyecto.",
        "process.s1_name": "Empatizar",
        "process.s1_desc": "Escucho a las personas con entrevistas, observación y encuestas.",
        "process.s2_name": "Definir",
        "process.s2_desc": "Convierto lo que encontré en un problema claro y medible.",
        "process.s3_name": "Idear",
        "process.s3_desc": "Exploro muchas soluciones, como en un Crazy 8’s, antes de elegir.",
        "process.s4_name": "Prototipar",
        "process.s4_desc": "Bajo la idea a wireframes y prototipos navegables en Figma.",
        "process.s5_name": "Testear",
        "process.s5_desc": "La pruebo con usuarios reales y ajusto lo que no funciona.",
        "process.more": "También trabajo con",
        "process.m1_name": "Diseño Centrado en el Usuario (UCD)",
        "process.m1_desc": "Las necesidades de las personas guían cada decisión.",
        "process.m2_name": "Scrum",
        "process.m2_desc": "Trabajo con ingeniería por sprints, con criterios de aceptación claros.",
        "process.m3_name": "Kanban",
        "process.m3_desc": "Mantengo el trabajo a la vista y limito lo que está en curso.",
        "process.m4_name": "Lean",
        "process.m4_desc": "Defino un MVP, lo valido y aprendo antes de construir más.",
        "process.m5_name": "Heurísticas de usabilidad",
        "process.m5_desc": "Reviso cada interfaz para detectar problemas a tiempo.",
        "process.m6_name": "Mobile-First y WCAG 2.1",
        "process.m6_desc": "Parto por el celular y cuido la accesibilidad desde el inicio.",
        "exp.prev": "Otras experiencias",
        "exp.p1_role": "Analista de Operaciones y Back Office",
        "exp.p1_desc": "Optimicé flujos de datos operativos: 20% más de eficiencia del equipo.",
        "exp.p2_role": "Diseñador Multimedia Freelance",
        "exp.p2_desc": "Rediseñé el portal institucional para simplificar el acceso a trámites legales.",
        "exp.p3_role": "Asistente de Proyectos",
        "exp.p3_desc": "Creé portales temáticos para operadoras móviles y los optimicé con análisis de KPI.",
        "exp.p4_role": "Diseñador Multimedia",
        "exp.p4_desc": "Creé la intranet del área de Producto y Ventas: 15% más de visibilidad interna.",
        "skills.t1_title": "Ecosistema Google AI y LLM",
        "skills.t1_desc": "Ingeniería de prompts, experimentación con modelos y experiencias con LLM reales.",
        "skills.t2_title": "Diseño y Prototipado",
        "skills.t2_desc": "Del wireframe al prototipo interactivo y al sistema de diseño escalable.",
        "skills.t2_figma": "Figma (Avanzado)",
        "skills.t3_title": "Desarrollo y Control",
        "skills.t3_desc": "Prototipos técnicos y un lenguaje común con el equipo de desarrollo.",
        "skills.t4_title": "Gestión, Agile y Testing",
        "skills.t4_desc": "Organización del trabajo, pruebas con usuarios y análisis de comportamiento.",
        "skills.areas": "Dónde aporto",
        "skills.c4_title": "Análisis Funcional y Accesibilidad",
        "skills.c4_b1": "Reglas de negocio, normativas locales y casos de borde",
        "skills.c4_b2": "Criterios de aceptación y entrega a ingeniería",
        "skills.c4_b3": "Accesibilidad digital según WCAG 2.1",
        "skills.badge": "Capacidades Clave",
        "skills.title": "Áreas de Expertise",
        "skills.subtitle": "Las herramientas con las que trabajo y lo que hago con ellas, de la investigación al prototipo funcional.",
        "skills.c1_title": "AI Product Design y UX/UI",
        "skills.c1_b1": "Interfaces inteligentes con supervisión humana (HITL)",
        "skills.c1_b2": "Arquitectura de información y flujos complejos",
        "skills.c1_b3": "Prototipos en Figma con variables y condicionales",
        "skills.c2_title": "Integración de IA",
        "skills.c2_b1": "Prompts complejos con Gemini y AI Studio",
        "skills.c2_b2": "Pruebas de modelos con Antigravity y Gemini Notebook",
        "skills.c2_b3": "Prototipos funcionales con LLM reales en Stitch",
        "skills.c3_title": "Estrategia de Producto",
        "skills.c3_b1": "Definición de MVP",
        "skills.c3_b2": "Análisis competitivo",
        "skills.c3_b3": "Diseño de flujos de conversión",

        // Casos de Estudio
        "projects.badge": "Portafolio Seleccionado",
        "projects.title": "Casos de Estudio",
        "projects.subtitle": "Soluciones de diseño aplicadas a retos de negocio reales y validación con usuarios.",
        "projects.view_btn": "Ver Caso PDF ↗",
        "projects.p1_tag": "Talento Digital",
        "projects.p1_title": "Tech Future",
        "projects.p1_desc": "Landing de una conferencia híbrida de tecnología, con un rediseño 2026 funcional: agenda para agendar, inscripción simple y grid responsive.",
        "projects.p2_desc": "App móvil para arrendar y poner en arriendo vestidos de fiesta, con reserva por fecha y chat entre arrendadora y arrendataria.",
        "projects.p3_desc": "Rediseño de la navegación de una marca chilena de mochilas a partir de un card sorting con usuarios reales.",
        "projects.p4_desc": "Rediseño del sitio de una tienda de bokasheras para que encontrar un producto o aprender a compostar sea simple.",
        "projects.p5_tag": "Proyecto propio · IA",
        "projects.p5_desc": "App de voz para cocinar con lo que tienes: guía paso a paso, muestra qué hace la IA y ofrece otra salida cuando no entiende.",
        "projects.p6_tag": "Proyecto propio · SaaS de IA",
        "projects.p6_desc": "SaaS de IA para diseñadores UX/UI: del briefing a la investigación, la arquitectura, el design system y un dossier para presentar.",
        "projects.p7_tag": "Concepto propio · IA",
        "projects.p7_desc": "Un agente de IA lee el PDF de un plan de salud, cita la página de cada dato y arma una guía clara para cada empleado.",
        "projects.open_case": "Ver caso de estudio",
        "projects.open_label": "Ver caso",
        "projects.pdf_btn": "Descargar PDF",
        "projects.pdf_aria": "Descargar el caso en PDF",
        "case.eyebrow": "Caso de estudio",
        "case.new_tab": "Abrir en pestaña nueva ↗",
        "case.close_aria": "Cerrar caso de estudio",
        "projects.p4_badge_sustain": "Sostenibilidad",

        // Certificaciones
        "certs.badge": "Acreditaciones & Estándares",
        "certs.title": "Certificaciones y Diplomas",
        "certs.subtitle": "Validación académica continua en Diseño de Producto, Gestión Ágil e Inteligencia Artificial.",
        "certs.verified": "Verificado",
        "certs.accredited": "Acreditada",
        "certs.btn_diploma": "Ver Diploma",
        "certs.btn_credential": "Ver Credencial",
        "certs.btn_certificate": "Ver Certificado",
        "certs.c1_title": "Bootcamp de Diseño UX/UI",
        "certs.c1_tooltip": "280 horas en User Research, Arquitectura de Información, Prototipado Avanzado y Handoff técnico.",
        "certs.c2_title": "Bootcamp Diseñador UX/UI",
        "certs.c2_tooltip": "6 módulos, 402 horas: Diseño Centrado en Usuarios, Métodos de Investigación UX, Diseño Visual y Desarrollo Web, Interfaz e Interacción, Arquitectura de la Información y Apresto Laboral. Proyecto de certificación aprobado.",
        "certs.c3_title": "Gestión de Proyectos con Metodologías Ágiles y Enfoques Lean",
        "certs.c3_tooltip": "40 horas, nota 100: Scrum, Kanban, gestión de prioridades de producto y articulación estratégica con equipos de ingeniería.",
        "certs.c4_title": "Design Thinking",
        "certs.c4_tooltip": "30 horas, nota 100: técnicas de descubrimiento de problemas, síntesis de hallazgos, ideación y validación rápida con stakeholders.",
        "certs.c5_title": "Diseño Web con HTML5 + CSS",
        "certs.c5_tooltip": "30 horas, nota 96: estándares de accesibilidad WCAG AA/AAA, diseño responsive, CSS Grid, Flexbox y optimización de carga web.",
        "certs.c6_title": "Qué es la IA generativa",
        "certs.c6_tooltip": "Estrategias de co-creación con LLMs, diseño de interfaces generativas y consideraciones éticas en UX para IA.",

        // Credly
        "credly.title": "Credenciales Verificadas",
        "credly.subtitle": "Insignias digitales oficiales con verificación criptográfica en tiempo real a través de Credly",
        "credly.link": "Ver todas las credenciales en Credly ↗",

        // Weekly Pulse
        "pulse.badge": "Actualidad & Tendencias",
        "pulse.title": "Weekly Pulse",
        "pulse.subtitle": "Se actualiza sola cada lunes con lo último de Nielsen Norman Group, UX Collective y UX Planet.",
        "pulse.btn": "Leer Artículo ↗",
        "pulse.a1_title": "Psicología Cognitiva y UX: El poder de los Modelos Mentales",
        "pulse.a1_desc": "Cómo entender la estructura del pensamiento humano nos permite diseñar interfaces que se sienten naturales e intuitivas.",
        "pulse.a2_title": "Carga Cognitiva: El enemigo silencioso de la Usabilidad",
        "pulse.a2_desc": "Estrategias basadas en la psicología para simplificar la toma de decisiones y mejorar la retención del usuario.",
        "pulse.a3_title": "Psicología del Usuario: El puente entre mente y tecnología",
        "pulse.a3_desc": "Análisis de cómo el trasfondo en ciencias del comportamiento transforma radicalmente la arquitectura de información.",

        // Contacto
        "contact.badge": "Hablemos de tu Proyecto",
        "contact.title": "Iniciar Conversación",
        "contact.desc": "¿Buscas potenciar la experiencia de usuario de tu producto o requieres consultoría estratégica? Cuéntame sobre tus objetivos.",
        "contact.name_label": "Nombre completo",
        "contact.name_ph": "Ej. Camila Morales",
        "contact.email_label": "Correo corporativo / personal",
        "contact.email_ph": "camila@empresa.com",
        "contact.msg_label": "Detalles del proyecto o desafío",
        "contact.msg_ph": "Describe brevemente el producto, metas de negocio o fecha estimada...",
        "contact.btn": "Enviar Mensaje",
        "contact.btn_sending": "Enviando...",
        "contact.msg_success": "¡Mensaje enviado! Te responderé a la brevedad.",
        "contact.msg_error": "Por favor, completa todos los campos.",
        "contact.msg_api_error": "Ocurrió un error al enviar. Intenta de nuevo o escríbeme directo a pbustamanteeguia.ux@gmail.com",

        // Footer
        "footer.text": "© 2026 Patricio Bustamante Eguía — AI Product Designer & UX/UI Designer."
    },
    en: {
        // Nav
        "nav.home": "Home",
        "nav.about": "About Me",
        "nav.experience": "Experience",
        "nav.skills": "Skills",
        "nav.projects": "Case Studies",
        "nav.certifications": "Certifications",
        "nav.contact": "Contact",
        "nav.lang_btn_aria": "Switch language to Spanish",
        "nav.lang_btn_title": "Cambiar a español",

        // Hero
        "hero.badge": "Open to new opportunities",
        "hero.badge_aria": "Status: Open to new opportunities",
        "hero.role": "AI Product Designer | UX/UI | I design digital products with generative AI, keeping people in control | Figma · Gemini · Claude",
        "hero.desc": "I connect human-centered methodologies with generative AI capabilities to create intelligent interfaces and bring new ideas to life.",
        "hero.cta_projects": "View Case Studies ↓",
        "hero.cta_cv": "View Resume (PDF) ↗",
        "hero.cta_cv_aria": "View Resume in PDF (opens in new tab)",

        // About Me
        "about.badge": "Professional Profile",
        "about.title": "About Me",
        "about.desc": "AI Product Designer specializing in bringing UX/UI and generative AI together. I design SaaS products and complex digital ecosystems: I define the business rules, create intuitive interfaces and take them to functional prototypes. I work with the Google AI suite and Figma, and my background in psychology and multimedia design helps me understand the people behind every screen.",

        // Experience
        "exp.badge": "Career History",
        "exp.title": "Experience",
        "exp.subtitle": "Product and interface design in organizations building from the ground up.",
        "exp.present": "2024 — Present",
        "exp.r1_role": "AI Product Designer",
        "exp.r1_b1": "Product design and interaction architecture for design automation platform.",
        "exp.r1_b2": "Flow conceptualization with sequential agents and <em>Human-in-the-Loop</em> (HITL) oversight components.",
        "exp.r1_b3": "High-fidelity interactive prototyping for functional validation.",
        "exp.r2_role": "Product UX Architect",
        "exp.r2_b1": "Comprehensive Mobile-First experience design and onboarding & matching flow architecture.",
        "exp.r2_b2": "Integration of responsible pet ownership regulations (Law 21.020) into the user journey.",
        "exp.r2_b3": "Exploration and integration of AI assistance models via Google AI Studio.",
        "exp.r3_role": "UX/UI Designer & Product Specialist",
        "exp.r3_b1": "Design leadership across multiple software projects and web platforms under Scrum methodology.",
        "exp.r3_b2": "Creation and maintenance of design systems in Figma to accelerate engineering handoff.",
        "exp.r3_b3": "User discovery, wireframing, and interactive prototyping of complex user flows.",

        // Skills
        "about.stat1": "case studies",
        "about.stat2": "verified credentials",
        "about.stat3": "hours of UX/UI training",
        "process.badge": "My Process",
        "process.title": "How I Design",
        "process.subtitle": "Design Thinking guides every case study. I combine it with agile frameworks and usability standards, depending on what the project needs.",
        "process.s1_name": "Empathize",
        "process.s1_desc": "I listen to people through interviews, observation and surveys.",
        "process.s2_name": "Define",
        "process.s2_desc": "I turn what I found into a clear, measurable problem.",
        "process.s3_name": "Ideate",
        "process.s3_desc": "I explore many solutions, like a Crazy 8’s, before choosing.",
        "process.s4_name": "Prototype",
        "process.s4_desc": "I bring the idea to wireframes and clickable Figma prototypes.",
        "process.s5_name": "Test",
        "process.s5_desc": "I test it with real users and fix what doesn’t work.",
        "process.more": "I also work with",
        "process.m1_name": "User-Centered Design (UCD)",
        "process.m1_desc": "People’s needs guide every decision.",
        "process.m2_name": "Scrum",
        "process.m2_desc": "I work with engineering in sprints, with clear acceptance criteria.",
        "process.m3_name": "Kanban",
        "process.m3_desc": "I keep work visible and limit what is in progress.",
        "process.m4_name": "Lean",
        "process.m4_desc": "I define an MVP, validate it and learn before building more.",
        "process.m5_name": "Usability heuristics",
        "process.m5_desc": "I review every interface to catch problems early.",
        "process.m6_name": "Mobile-First and WCAG 2.1",
        "process.m6_desc": "I start with mobile and build in accessibility from day one.",
        "exp.prev": "Other experience",
        "exp.p1_role": "Operations & Back Office Analyst",
        "exp.p1_desc": "Optimized operational data flows: 20% increase in team efficiency.",
        "exp.p2_role": "Freelance Multimedia Designer",
        "exp.p2_desc": "Redesigned the institutional portal to simplify access to legal procedures.",
        "exp.p3_role": "Project Assistant",
        "exp.p3_desc": "Created themed portals for mobile operators and optimized them through KPI analysis.",
        "exp.p4_role": "Multimedia Designer",
        "exp.p4_desc": "Built the Product and Sales intranet: 15% increase in internal visibility.",
        "skills.t1_title": "Google AI Ecosystem & LLMs",
        "skills.t1_desc": "Prompt engineering, model experimentation and experiences with real LLMs.",
        "skills.t2_title": "Design & Prototyping",
        "skills.t2_desc": "From wireframe to interactive prototype and scalable design system.",
        "skills.t2_figma": "Figma (Advanced)",
        "skills.t3_title": "Development & Control",
        "skills.t3_desc": "Technical prototypes and a shared language with the development team.",
        "skills.t4_title": "Management, Agile & Testing",
        "skills.t4_desc": "Work organization, user testing and behavior analysis.",
        "skills.areas": "Where I add value",
        "skills.c4_title": "Functional Analysis & Accessibility",
        "skills.c4_b1": "Business rules, local regulations and edge cases",
        "skills.c4_b2": "Acceptance criteria and engineering handoff",
        "skills.c4_b3": "Digital accessibility under WCAG 2.1",
        "skills.badge": "Core Competencies",
        "skills.title": "Areas of Expertise",
        "skills.subtitle": "The tools I work with and what I do with them, from research to functional prototype.",
        "skills.c1_title": "AI Product Design & UX/UI",
        "skills.c1_b1": "Intelligent interfaces with human oversight (HITL)",
        "skills.c1_b2": "Information architecture and complex flows",
        "skills.c1_b3": "Figma prototypes with variables and conditionals",
        "skills.c2_title": "AI Integration",
        "skills.c2_b1": "Complex prompts with Gemini and AI Studio",
        "skills.c2_b2": "Model testing with Antigravity and Gemini Notebook",
        "skills.c2_b3": "Functional prototypes with real LLMs in Stitch",
        "skills.c3_title": "Product Strategy",
        "skills.c3_b1": "MVP definition",
        "skills.c3_b2": "Competitive analysis",
        "skills.c3_b3": "Conversion flow design",

        // Case Studies
        "projects.badge": "Selected Portfolio",
        "projects.title": "Case Studies",
        "projects.subtitle": "Design solutions applied to real business challenges and validated with users.",
        "projects.view_btn": "View Case PDF ↗",
        "projects.p1_tag": "Talento Digital",
        "projects.p1_title": "Tech Future",
        "projects.p1_desc": "Landing page for a hybrid tech conference, with a working 2026 redesign: a day-by-day agenda, simple registration and a responsive grid.",
        "projects.p2_desc": "Mobile app to rent out and rent party dresses, with date-based booking and a chat between lender and renter.",
        "projects.p3_desc": "Navigation redesign for a Chilean backpack brand, based on a card sorting study with real users.",
        "projects.p4_desc": "Website redesign for a home-composting bucket store, so finding a product or learning to compost is simple.",
        "projects.p5_tag": "Personal project · AI",
        "projects.p5_desc": "Voice app for cooking with what you have: step-by-step guidance, visible AI status and a way out when it does not understand.",
        "projects.p6_tag": "Personal project · AI SaaS",
        "projects.p6_desc": "AI SaaS for UX/UI designers: from the brief to research, information architecture, a design system and a dossier to present.",
        "projects.p7_tag": "Personal concept · AI",
        "projects.p7_desc": "An AI agent reads a health plan PDF, cites the page behind every value and builds a clear guide for each employee.",
        "projects.open_case": "View case study (ES)",
        "projects.open_label": "View case",
        "projects.pdf_btn": "Download PDF",
        "projects.pdf_aria": "Download the case as a PDF",
        "case.eyebrow": "Case study · in Spanish",
        "case.new_tab": "Open in new tab ↗",
        "case.close_aria": "Close case study",
        "projects.p4_badge_sustain": "Sustainability",

        // Certifications
        "certs.badge": "Accreditations & Standards",
        "certs.title": "Certifications & Diplomas",
        "certs.subtitle": "Continuous academic validation in Product Design, Agile Management, and Artificial Intelligence.",
        "certs.verified": "Verified",
        "certs.accredited": "Accredited",
        "certs.btn_diploma": "View Diploma",
        "certs.btn_credential": "View Credential",
        "certs.btn_certificate": "View Certificate",
        "certs.c1_title": "UX/UI Design Bootcamp",
        "certs.c1_tooltip": "280 hours in User Research, Information Architecture, Advanced Prototyping, and technical Handoff.",
        "certs.c2_title": "UX/UI Designer Bootcamp",
        "certs.c2_tooltip": "6 modules, 402 hours: User-Centered Design, UX Research Methods, Visual Design and Web Development, Interface and Interaction Design, Information Architecture and Job Readiness. Certification project passed.",
        "certs.c3_title": "Project Management with Agile Methodologies and Lean Approaches",
        "certs.c3_tooltip": "40 hours, score 100: Scrum, Kanban, product priority management, and strategic alignment with engineering teams.",
        "certs.c4_title": "Design Thinking",
        "certs.c4_tooltip": "30 hours, score 100: problem discovery techniques, findings synthesis, ideation, and rapid validation with stakeholders.",
        "certs.c5_title": "Web Design with HTML5 + CSS",
        "certs.c5_tooltip": "30 hours, score 96: WCAG AA/AAA accessibility standards, responsive design, CSS Grid, Flexbox, and web performance optimization.",
        "certs.c6_title": "What is Generative AI",
        "certs.c6_tooltip": "Co-creation strategies with LLMs, generative interface design, and ethical UX considerations for AI.",

        // Credly
        "credly.title": "Verified Credentials",
        "credly.subtitle": "Official digital badges with real-time cryptographic verification through Credly",
        "credly.link": "View all credentials on Credly ↗",

        // Weekly Pulse
        "pulse.badge": "News & Trends",
        "pulse.title": "Weekly Pulse",
        "pulse.subtitle": "Updates itself every Monday with the latest from Nielsen Norman Group, UX Collective and UX Planet.",
        "pulse.btn": "Read Article ↗",
        "pulse.a1_title": "Cognitive Psychology & UX: The Power of Mental Models",
        "pulse.a1_desc": "How understanding human thought structures enables designing interfaces that feel natural and intuitive.",
        "pulse.a2_title": "Cognitive Load: The Silent Enemy of Usability",
        "pulse.a2_desc": "Psychology-based strategies to simplify decision making and improve user retention.",
        "pulse.a3_title": "User Psychology: The Bridge Between Mind and Technology",
        "pulse.a3_desc": "Analysis of how behavioral science backgrounds fundamentally transform information architecture.",

        // Contact
        "contact.badge": "Let's Talk About Your Project",
        "contact.title": "Start a Conversation",
        "contact.desc": "Looking to elevate your product's user experience or need strategic consulting? Tell me about your goals.",
        "contact.name_label": "Full Name",
        "contact.name_ph": "e.g. Alex Morgan",
        "contact.email_label": "Work / Personal Email",
        "contact.email_ph": "alex@company.com",
        "contact.msg_label": "Project or challenge details",
        "contact.msg_ph": "Briefly describe the product, business goals, or estimated timeline...",
        "contact.btn": "Send Message",
        "contact.btn_sending": "Sending...",
        "contact.msg_success": "Message sent! I'll get back to you shortly.",
        "contact.msg_error": "Please complete all fields.",
        "contact.msg_api_error": "An error occurred while sending. Please try again or email me directly at pbustamanteeguia.ux@gmail.com",

        // Footer
        "footer.text": "© 2026 Patricio Bustamante Eguía — AI Product Designer & UX/UI Designer."
    }
};

let currentLang = 'es';
try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'en' || saved === 'es') currentLang = saved;
} catch (e) {}

const cvByLang = {
    es: 'documentos/cv-patricio-bustamante.pdf',
    en: 'documentos/cv-patricio-bustamante-en.pdf'
};

function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    try {
        localStorage.setItem('portfolio_lang', lang);
    } catch (e) {}

    document.documentElement.lang = lang;

    const toggleBtn = document.getElementById('langToggle');
    const toggleText = document.getElementById('langToggleText');
    if (toggleBtn && toggleText) {
        const nextLang = lang === 'es' ? 'en' : 'es';
        toggleText.textContent = nextLang.toUpperCase();
        toggleBtn.setAttribute('aria-label', translations[lang]['nav.lang_btn_aria']);
        toggleBtn.setAttribute('title', translations[lang]['nav.lang_btn_title']);
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            el.setAttribute('placeholder', translations[lang][key]);
        }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (translations[lang] && translations[lang][key]) {
            el.setAttribute('aria-label', translations[lang][key]);
        }
    });

    // El CV se abre en el idioma del sitio
    const cvLink = document.getElementById('cta-cv');
    if (cvLink) cvLink.setAttribute('href', cvByLang[lang]);

    document.dispatchEvent(new Event('langchange'));
}

// Inicialización de evento para el botón de traducción
const langToggle = document.getElementById('langToggle');
if (langToggle) {
    langToggle.addEventListener('click', () => {
        const targetLang = currentLang === 'es' ? 'en' : 'es';
        setLanguage(targetLang);
    });
}

// Aplicar idioma guardado al cargar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setLanguage(currentLang));
} else {
    setLanguage(currentLang);
}

// ===== MENÚ HAMBURGUESA =====
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navList = document.getElementById('navList');

hamburgerBtn.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('header-nav__list--open');
    hamburgerBtn.classList.toggle('header-nav__hamburger--open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', isOpen.toString());
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.header-nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('header-nav__list--open');
        hamburgerBtn.classList.remove('header-nav__hamburger--open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
});

// ===== SCROLL: nav con fondo al hacer scroll =====
const nav = document.getElementById('header-nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('header-nav--scrolled', window.scrollY > 50);
});

// ===== MODAL DE IMAGEN =====
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');

function openModal(src, caption) {
    modal.style.display = 'flex';
    modalImg.src = src;
    modalImg.alt = caption || '';
    if (caption) modalCaption.textContent = caption;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
modalClose.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ===== MODAL DE CASO DE ESTUDIO (ventana emergente con el caso en HTML) =====
(function () {
    const dialog = document.getElementById('caseModal');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    const frame = document.getElementById('caseModalFrame');
    const titleEl = document.getElementById('caseModalTitle');
    const newTab = document.getElementById('caseModalNewTab');
    const closeBtn = document.getElementById('caseModalClose');
    const panel = dialog.querySelector('.case-modal__panel');
    const root = document.documentElement;
    let opener = null;
    let closing = false;

    const titles = {};
    document.querySelectorAll('button[data-case][data-case-title]').forEach(b => {
        titles[b.dataset.case] = b.dataset.caseTitle;
    });

    function setOrigin(el) {
        // La ventana crece desde la tarjeta que se pinchó
        const card = el && el.closest('.project-card');
        if (!card) { panel.style.removeProperty('--case-origin'); return; }
        const r = card.getBoundingClientRect();
        const p = panel.getBoundingClientRect();
        const x = r.left + r.width / 2 - p.left;
        const y = r.top + r.height / 2 - p.top;
        panel.style.setProperty('--case-origin', `${Math.round(x)}px ${Math.round(y)}px`);
    }

    function openCase(key, trigger) {
        const src = `casos/${key}/index.html`;
        opener = trigger || document.activeElement;
        closing = false;
        titleEl.textContent = titles[key] || '';
        frame.title = (titles[key] || '') + ' — ' + (currentLang === 'en' ? 'case study' : 'caso de estudio');
        newTab.href = src;
        dialog.classList.remove('is-closing', 'is-loaded');
        frame.src = src;
        const gap = window.innerWidth - root.clientWidth;
        root.classList.add('case-open');
        if (gap > 0) root.style.paddingRight = gap + 'px';
        dialog.showModal();
        setOrigin(trigger);
        dialog.classList.add('is-opening');
        closeBtn.focus({ preventScroll: true });
    }

    function finishClose() {
        dialog.classList.remove('is-closing', 'is-opening', 'is-loaded');
        if (dialog.open) dialog.close();
        frame.src = 'about:blank';
        root.classList.remove('case-open');
        root.style.paddingRight = '';
        closing = false;
        if (opener && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
    }

    function closeCase() {
        if (!dialog.open || closing) return;
        closing = true;
        dialog.classList.remove('is-opening');
        dialog.classList.add('is-closing');
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { finishClose(); return; }
        let done = false;
        const end = () => { if (!done) { done = true; finishClose(); } };
        panel.addEventListener('animationend', end, { once: true });
        setTimeout(end, 450);
    }

    frame.addEventListener('load', () => {
        if (!dialog.open || frame.src === 'about:blank') return;
        dialog.classList.add('is-loaded');
        try {
            const doc = frame.contentDocument;
            // Escape dentro del caso también cierra la ventana
            doc.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); closeCase(); } });
            // Enlaces externos del caso se abren en otra pestaña
            doc.querySelectorAll('a[href]').forEach(a => {
                const href = a.getAttribute('href');
                if (href && !href.startsWith('#')) { a.target = '_blank'; a.rel = 'noopener'; }
            });
        } catch (e) { /* otro origen: sin cambios */ }
    });

    document.querySelectorAll('[data-case]').forEach(el => {
        if (el === dialog) return;
        el.addEventListener('click', () => {
            const btn = el.matches('button') ? el : el.closest('.project-card').querySelector('button[data-case]');
            openCase(el.dataset.case, btn);
        });
    });

    closeBtn.addEventListener('click', closeCase);
    dialog.addEventListener('cancel', e => { e.preventDefault(); closeCase(); });
    // Clic afuera de la ventana (en el fondo oscurecido)
    dialog.addEventListener('click', e => { if (e.target === dialog) closeCase(); });
})();

// ===== FORMULARIO DE CONTACTO (EmailJS) =====
// ─────────────────────────────────────────────────────────────────
//  CONFIGURACIÓN: Reemplaza los valores entre comillas con los tuyos
//  obtenidos en https://www.emailjs.com
// ─────────────────────────────────────────────────────────────────
const EMAILJS_PUBLIC_KEY  = 'J1_wfPu9sLCyfnMvw';
const EMAILJS_SERVICE_ID  = 'service_08tvtaj';
const EMAILJS_TEMPLATE_ID = 'template_uz7bef9';

// Inicialización de EmailJS (a prueba de ad-blockers)
(function () {
    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }
})();

const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        formFeedback.textContent = translations[currentLang]['contact.msg_error'];
        formFeedback.className = 'contact-form__feedback contact-form__feedback--error';
        return;
    }

    submitBtn.textContent = translations[currentLang]['contact.btn_sending'];
    submitBtn.disabled    = true;
    formFeedback.textContent = '';
    formFeedback.className   = 'contact-form__feedback';

    const templateParams = {
        name:      name,
        email:     email,
        message:   message,
        reply_to:  email
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(() => {
            formFeedback.textContent = translations[currentLang]['contact.msg_success'];
            formFeedback.className   = 'contact-form__feedback contact-form__feedback--success';
            contactForm.reset();
        })
        .catch((err) => {
            console.error('EmailJS error:', err);
            formFeedback.textContent = translations[currentLang]['contact.msg_api_error'];
            formFeedback.className   = 'contact-form__feedback contact-form__feedback--error';
        })
        .finally(() => {
            submitBtn.textContent = translations[currentLang]['contact.btn'];
            submitBtn.disabled    = false;
        });
});

// ===== MOTION LAYER (dic 2026): cargo rotativo, cascada y lienzo vivo =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-motion');

    const pointerSvg = '<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M1.5 1.5l14 7.6-6.2 1.6-3.4 6.8-4.4-16z" fill="currentColor" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';

    // 6. Intro: el logo se dibuja, la IA desordena la B, Patricio la corrige y las letras celebran.
    // Sale solo la primera visita; se salta con clic, Esc o "Saltar". Con #intro en la dirección se repite siempre.
    const pbePaths = '<path pathLength="1" d="M3 24V4h7a5.5 5.5 0 0 1 0 11H3"/><path pathLength="1" d="M19 24V4h6.5a5 5 0 0 1 0 10H19m6.5 0a5 5 0 0 1 0 10H19"/><path pathLength="1" d="M47 4H37v20h10M37 14h8"/>';
    async function playIntro(intro, talk, isClosed) {
        const pause = (ms) => new Promise(resolve => setTimeout(resolve, ms));
        const letters = [...intro.querySelectorAll('.intro__logo path')];
        const b = letters[1];
        const ai = intro.querySelector('.canvas-cursor--ai');
        const human = intro.querySelector('.canvas-cursor--human');
        const say = (cursor, text) => { cursor.querySelector('span').textContent = text; };
        const tap = (cursor) => { cursor.classList.remove('is-click'); void cursor.offsetWidth; cursor.classList.add('is-click'); };
        const swoop = 'cubic-bezier(0.22, 1, 0.36, 1)';
        const at = (x, y) => `translate(${x}px, ${y}px)`;
        const move = (el, from, to, ms) => {
            el.style.opacity = '1';
            return el.animate([{ transform: at(...from) }, { transform: at(...to) }], { duration: ms, easing: swoop, fill: 'forwards' }).finished;
        };
        const W = innerWidth, H = innerHeight;

        await pause(1400); // el logo se dibuja
        if (isClosed()) return;
        const r = b.getBoundingClientRect();
        const grab = [r.left + r.width * 0.6, r.top + r.height * 0.6];
        const drop = [grab[0] + r.width * 0.3, grab[1] - r.height * 0.55];

        // La IA entra, toma la B y propone algo raro
        await move(ai, [W + 40, H * 0.2], grab, 600);
        tap(ai);
        say(ai, talk.idea);
        const bent = 'translate(10%, -45%) rotate(24deg) scale(1.35)';
        b.classList.add('is-ai');
        b.animate([{ transform: 'none' }, { transform: bent }], { duration: 550, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', fill: 'forwards' });
        await move(ai, grab, drop, 550);
        const wobble = b.animate(
            [{ transform: bent }, { transform: 'translate(10%, -45%) rotate(14deg) scale(1.35)' }, { transform: bent }],
            { duration: 420, iterations: Infinity, easing: 'ease-in-out' }
        );
        await pause(200);

        // Patricio la devuelve a su lugar
        const near = [drop[0] - r.width * 0.55, drop[1] + r.height * 0.35];
        await move(human, [-90, H * 0.85], near, 650);
        tap(human);
        say(human, talk.fix);
        await pause(120);
        wobble.cancel();
        b.classList.remove('is-ai');
        move(human, near, [r.left + r.width * 0.35, r.bottom + 22], 450);
        move(ai, drop, [r.right + r.width * 1.5, r.top - 62], 600);
        say(ai, talk.ai);
        await b.animate([{ transform: bent }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', fill: 'forwards' }).finished;
        if (isClosed()) return;

        // Las letras saltan y salen figuras del lienzo
        letters.forEach((l, i) => l.animate([
            { transform: 'none' },
            { transform: 'scale(1.12, 0.8)', offset: 0.2 },
            { transform: 'translateY(-55%) scale(0.92, 1.1)', offset: 0.5 },
            { transform: 'scale(1.1, 0.86)', offset: 0.8 },
            { transform: 'none' }
        ], { duration: 620, delay: i * 90, easing: 'ease-in-out' }));
        const mark = intro.querySelector('.intro__mark');
        const reach = Math.min(W * 0.42, 270);
        for (let i = 0; i < 20; i++) {
            const bit = document.createElement('span');
            bit.className = `intro__bit intro__bit--${i % 4}`;
            mark.appendChild(bit);
            const a = (i / 20) * Math.PI * 2 + 0.2;
            const d = reach * (0.7 + (i * 7 % 10) / 30);
            const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.72;
            bit.animate([
                { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
                { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${120 + i * 25}deg) scale(1)`, opacity: 1, offset: 0.6, easing: 'ease-in' },
                { transform: `translate(calc(-50% + ${x * 1.08}px), calc(-50% + ${y + 60}px)) rotate(${220 + i * 25}deg) scale(0.6)`, opacity: 0 }
            ], { duration: 1150, delay: 180 + (i % 5) * 25, easing: swoop, fill: 'both' });
        }
        await pause(1050);
    }

    const introDone = (() => {
        let seen = false;
        try { seen = localStorage.getItem('pbe_intro_v2') === '1'; localStorage.setItem('pbe_intro_v2', '1'); } catch (e) { seen = true; }
        if (location.hash === '#intro') seen = false;
        if (seen || !document.body) return Promise.resolve();
        const talk = currentLang === 'en'
            ? { ai: 'AI', idea: 'Like this?', fix: 'Better like this' }
            : { ai: 'IA', idea: '¿Y así?', fix: 'Mejor así' };
        const intro = document.createElement('div');
        intro.className = 'intro';
        intro.innerHTML =
            `<div class="intro__mark"><svg class="intro__logo" viewBox="0 0 50 28" aria-hidden="true">${pbePaths}</svg>` +
            '<span class="intro__sel" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>' +
            `<div class="canvas-cursor canvas-cursor--ai" aria-hidden="true">${pointerSvg}<span>${talk.ai}</span></div>` +
            `<div class="canvas-cursor canvas-cursor--human" aria-hidden="true">${pointerSvg}<span>Patricio</span></div>` +
            `<button type="button" class="intro__skip">${currentLang === 'en' ? 'Skip intro' : 'Saltar intro'}</button>`;
        document.documentElement.classList.add('intro-on');
        document.body.appendChild(intro);
        return new Promise(resolve => {
            let closed = false;
            const onKey = (e) => { if (e.key === 'Escape') close(); };
            function close() {
                if (closed) return;
                closed = true;
                removeEventListener('keydown', onKey);
                intro.classList.add('is-out');
                document.documentElement.classList.remove('intro-on');
                setTimeout(() => intro.remove(), 500);
                resolve();
            }
            intro.addEventListener('click', close);
            addEventListener('keydown', onKey);
            setTimeout(close, 7500); // respaldo, por si el navegador pausa la animación
            playIntro(intro, talk, () => closed).then(close, close);
        });
    })();

    // 2. Cargo que rota en el hero (sale más rápido de lo que entra)
    const rotatorWord = document.querySelector('.hero__rotator-word');
    // Los mismos textos del titular de LinkedIn, en el idioma del selector
    const rolesByLang = {
        es: ['AI Product Designer', 'UX/UI', 'Diseño productos digitales con IA generativa, manteniendo a las personas en control', 'Figma · Gemini · Claude'],
        en: ['AI Product Designer', 'UX/UI', 'I design digital products with generative AI, keeping people in control', 'Figma · Gemini · Claude']
    };
    const rolesNow = () => rolesByLang[currentLang] || rolesByLang.es;
    let roleIndex = 0;
    let rotatorStarted = false;
    function startRotator() {
        if (!rotatorWord || rotatorStarted) return;
        rotatorStarted = true;
        // Las frases largas se quedan más tiempo, para alcanzar a leerlas
        const holdTime = () => 2600 + rolesNow()[roleIndex].length * 35;
        const next = () => {
            if (document.hidden) { setTimeout(next, 1000); return; }
            rotatorWord.classList.add('is-out');
            setTimeout(() => {
                const roles = rolesNow();
                roleIndex = (roleIndex + 1) % roles.length;
                rotatorWord.textContent = roles[roleIndex];
                rotatorWord.classList.remove('is-out');
                rotatorWord.classList.add('is-below');
                void rotatorWord.offsetWidth; // fija la posición inicial antes de entrar
                rotatorWord.classList.remove('is-below');
                setTimeout(next, holdTime());
            }, 360);
        };
        setTimeout(next, holdTime());
    }

    document.addEventListener('langchange', () => {
        if (rotatorWord) rotatorWord.textContent = rolesNow()[roleIndex % rolesNow().length];
    });

    // 4. Lienzo vivo: Patricio y la IA arman el hero (Human-in-the-Loop)
    const canvasText = {
        es: { frame: 'Hero · Frame', ai: 'IA', suggest: 'IA sugiere', approved: 'Aprobado' },
        en: { frame: 'Hero · Frame', ai: 'AI', suggest: 'AI suggests', approved: 'Approved' }
    };
    const checkSvg = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    function placeAt(el, x, y) {
        el._pos = { x, y };
        el.style.transform = `translate(${x}px, ${y}px)`;
    }

    function glideTo(el, x, y, ms) {
        const from = el._pos;
        el._pos = { x, y };
        const anim = el.animate(
            [{ transform: `translate(${from.x}px, ${from.y}px)` }, { transform: `translate(${x}px, ${y}px)` }],
            { duration: ms, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }
        );
        return anim.finished.then(() => {
            el.style.transform = `translate(${x}px, ${y}px)`;
            anim.cancel();
        });
    }

    // La IA sigue tu mouse dentro del hero, con calma
    function followPointer(hero, ai) {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            ai.classList.add('is-gone');
            return;
        }
        const rest = { x: ai._pos.x, y: ai._pos.y };
        let target = rest;
        let frameId = null;
        const step = () => {
            const p = ai._pos;
            const nx = p.x + (target.x - p.x) * 0.08;
            const ny = p.y + (target.y - p.y) * 0.08;
            placeAt(ai, nx, ny);
            frameId = (Math.abs(target.x - nx) + Math.abs(target.y - ny) > 0.5) ? requestAnimationFrame(step) : null;
        };
        const kick = () => { if (!frameId) frameId = requestAnimationFrame(step); };
        hero.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            const h = hero.getBoundingClientRect();
            target = { x: e.clientX - h.left + 26, y: e.clientY - h.top + 22 };
            kick();
        });
        hero.addEventListener('pointerleave', () => { target = rest; kick(); });
        window.addEventListener('resize', () => ai.classList.add('is-gone'), { once: true });
    }

    async function runHeroCanvas() {
        const hero = document.querySelector('.hero');
        const title = document.querySelector('.hero__title');
        const role = document.querySelector('.hero__role');
        if (!hero || !title || !role || !hero.animate) { startRotator(); return; }
        await introDone;
        const t = canvasText[currentLang] || canvasText.es;

        const layer = document.createElement('div');
        layer.className = 'canvas-layer';
        layer.setAttribute('aria-hidden', 'true');
        layer.innerHTML =
            `<div class="canvas-frame"><span class="canvas-frame__label">${t.frame}</span><i></i><i></i><i></i><i></i></div>` +
            `<div class="canvas-chip"><span class="canvas-chip__icon">${checkSvg}</span><span class="canvas-chip__text">${t.suggest}</span></div>` +
            `<div class="canvas-cursor canvas-cursor--human">${pointerSvg}<span>Patricio</span></div>` +
            `<div class="canvas-cursor canvas-cursor--ai">${pointerSvg}<span>${t.ai}</span></div>`;
        hero.appendChild(layer);

        const frame = layer.querySelector('.canvas-frame');
        const chip = layer.querySelector('.canvas-chip');
        const chipText = layer.querySelector('.canvas-chip__text');
        const human = layer.querySelector('.canvas-cursor--human');
        const ai = layer.querySelector('.canvas-cursor--ai');
        const box = (el) => {
            const h = hero.getBoundingClientRect();
            const r = el.getBoundingClientRect();
            return { x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height, W: h.width };
        };

        role.classList.add('is-suggested');
        await wait(750); // deja terminar la entrada del hero
        const tb = box(title);
        const rb = box(role);
        const pad = { x: 16, y: 10 };
        Object.assign(frame.style, {
            left: `${tb.x - pad.x}px`, top: `${tb.y - pad.y}px`,
            width: `${tb.w + pad.x * 2}px`, height: `${tb.h + pad.y * 2}px`
        });
        const chipX = Math.max(8, Math.min(rb.x + rb.w - 24, tb.W - 150));
        const chipY = rb.y + rb.h + 8;
        Object.assign(chip.style, { left: `${chipX}px`, top: `${chipY}px` });

        placeAt(human, tb.x - 90, tb.y + tb.h + 150);
        placeAt(ai, tb.W - 70, rb.y + 130);
        layer.classList.add('is-on');

        // Patricio dibuja el marco
        await glideTo(human, tb.x - pad.x, tb.y - pad.y, 750);
        frame.classList.add('is-drawing');
        await glideTo(human, tb.x + tb.w + pad.x, tb.y + tb.h + pad.y, 850);
        frame.classList.add('is-selected');

        // La IA propone el cargo
        await glideTo(ai, Math.min(rb.x + rb.w + 4, tb.W - 60), rb.y + rb.h * 0.6, 750);
        role.classList.add('is-typing');
        chip.classList.add('is-on');
        await wait(700);

        // Patricio lo aprueba
        await glideTo(human, chipX + 14, chipY + 10, 700);
        human.classList.add('is-click');
        chip.classList.add('is-approved');
        chipText.textContent = t.approved;
        role.classList.remove('is-suggested', 'is-typing');
        startRotator();
        await wait(1000);

        layer.classList.add('is-settled');
        await wait(500);
        human.classList.add('is-gone');
        // La IA descansa junto al nombre, para no tapar las frases largas del titular
        await glideTo(ai, Math.min(tb.x + tb.w + 28, tb.W - 60), tb.y + tb.h * 0.35, 700);
        followPointer(hero, ai);
    }

    runHeroCanvas().catch(startRotator);

    // 3. Tarjetas en cascada (40 ms entre una y otra)
    const staggerSelector = '.experience-card, .method-card, .earlier__item, .skill-card, .project-card, .cert-card, .credly-badge, .news-card';
    document.querySelectorAll('.reveal').forEach(section => {
        const items = section.querySelectorAll(staggerSelector);
        if (!items.length) return;
        items.forEach((item, i) => {
            item.classList.add('stagger-item');
            item.style.setProperty('--stagger-i', i);
        });
        // Al terminar la entrada se quitan las clases para que el hover responda sin retraso
        const cleanup = new IntersectionObserver((entries, obs) => {
            if (!entries.some(e => e.isIntersecting)) return;
            obs.disconnect();
            setTimeout(() => {
                items.forEach(item => {
                    item.classList.remove('stagger-item');
                    item.style.removeProperty('--stagger-i');
                });
            }, 120 + items.length * 40 + 700);
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        cleanup.observe(section);
    });

    // ===== MOTION V3 (dic 2026): títulos, cifras, Design Thinking, dispositivos, botones y fondo vivo =====

    // 7. Títulos que se revelan palabra por palabra, línea a línea
    const titleSel = '.section-heading__title, .about-me__title, .contact-form__title';
    const titleObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            obs.unobserve(entry.target);
            entry.target.querySelectorAll(titleSel).forEach(el => {
                const orig = el.textContent.trim();
                const words = orig.split(/\s+/);
                el.innerHTML = words.map((w, i) => `<span class="w"><span style="--wi:${i}">${escapeHtml(w)}</span></span>`).join(' ');
                el.classList.add('title-split');
                requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
                // Al terminar vuelve a ser texto simple, para que el cambio de idioma siga funcionando
                setTimeout(() => {
                    if (el.querySelector('.w')) el.textContent = orig;
                    el.classList.remove('title-split', 'is-in');
                }, 1000 + words.length * 70);
            });
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(section => {
        if (section.querySelector(titleSel)) titleObserver.observe(section);
    });

    // 8. Cifras que cuentan desde 0 al aparecer
    const countObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            obs.unobserve(entry.target);
            const el = entry.target;
            const target = parseInt(el.dataset.count, 10) || 0;
            const t0 = performance.now();
            const dur = 1300;
            const tick = (now) => {
                const k = Math.min(1, (now - t0) / dur);
                el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
                if (k < 1) requestAnimationFrame(tick);
            };
            el.textContent = '0';
            requestAnimationFrame(tick);
        });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

    // 9. Design Thinking: la línea y las etapas se arman al bajar (y se desarman al subir)
    const dt = document.querySelector('.dt');
    if (dt) {
        const steps = Array.from(dt.querySelectorAll('.dt-step'));
        let dtTicking = false;
        const dtUpdate = () => {
            dtTicking = false;
            const r = dt.getBoundingClientRect();
            const vh = window.innerHeight;
            const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.3)));
            dt.style.setProperty('--p', p.toFixed(3));
            steps.forEach((s, i) => s.classList.toggle('is-on', p >= (i / (steps.length - 1)) * 0.94 + 0.03));
        };
        const dtOnScroll = () => { if (!dtTicking) { dtTicking = true; requestAnimationFrame(dtUpdate); } };
        dt.classList.add('is-live');
        addEventListener('scroll', dtOnScroll, { passive: true });
        addEventListener('resize', dtOnScroll);
        dtUpdate();
    }

    // 10. Portadas vivas: la pantalla del caso se desliza dentro de un celular o un notebook.
    // Para cambiar una portada basta con editar esta lista:
    //   kind: 'laptop' o 'phone'
    //   motion: 'scroll' (baja continuo), 'steps' (pasa pantalla por pantalla hacia arriba) o 'slide' (pasa hacia el lado)
    //   shots: imágenes de casos/<caso>/img/ (steps y slide usan 3), o page: una página HTML viva del caso
    //   ar: proporción de la pantalla del celular (ancho / alto)
    const covers = {
        'plain-sight': [
            { kind: 'laptop', motion: 'steps', shots: ['01', '03', '04'] },
            { kind: 'phone', motion: 'slide', ar: '456 / 987', shots: ['m-inicio', 'm-simulador', 'm-preguntar'] }
        ],
        '8brains': [{ kind: 'laptop', motion: 'scroll', shots: ['inicio', 'proyectos', 'mapa'] }],
        'nonna-ia': [{ kind: 'phone', motion: 'slide', ar: '731 / 1582', shots: ['1-inicio', '2-escuchando', '4-receta'] }],
        'dressup': [
            { kind: 'laptop', motion: 'scroll', shots: ['landing-completa'] },
            { kind: 'phone', motion: 'slide', ar: '636 / 1422', shots: ['2-elegir', '3-reserva', '6-chat'] }
        ],
        'coyote-bags': [{ kind: 'laptop', motion: 'scroll', shots: ['inicio', 'tienda', 'detalle'] }],
        'sr-compost': [
            { kind: 'laptop', motion: 'scroll', shots: ['despues-productos'] },
            { kind: 'phone', motion: 'slide', ar: '749 / 1620', shots: ['m1-home', 'm2-productos', 'm3-compra'] }
        ],
        'tech-future': [
            { kind: 'laptop', motion: 'scroll', page: 'casos/tech-future/rediseno/index.html', vw: 1280 },
            { kind: 'phone', motion: 'scroll', ar: '9 / 19.5', page: 'casos/tech-future/rediseno/index.html', vw: 390 }
        ]
    };
    const liveBoxes = [];
    document.querySelectorAll('.project-card__image-container--case').forEach(box => {
        const key = box.dataset.case;
        const list = covers[key];
        if (!list) return;
        const made = list.map(d => {
            const dev = document.createElement('div');
            dev.className = `device device--${d.kind} device--${d.motion}`;
            dev.setAttribute('aria-hidden', 'true');
            if (d.ar) dev.style.setProperty('--ar', d.ar);
            const inner = d.page
                ? `<div class="device__track device__track--page"><iframe tabindex="-1" title="" data-src="${d.page}" style="width:${d.vw}px"></iframe></div>`
                : `<div class="device__track">${d.shots.map(s => `<img alt="" decoding="async" data-src="casos/${key}/img/${s}.webp">`).join('')}</div>`;
            dev.innerHTML = `<div class="device__screen">${inner}</div>`;
            box.insertBefore(dev, box.querySelector('.project-card__overlay'));
            return { dev, d, screen: dev.querySelector('.device__screen') };
        });
        box.classList.add('has-device');
        if (made.length > 1) box.classList.add('has-device--duo');
        let woken = false;
        // Una página viva se dibuja a su ancho real y se achica para caber en la pantalla
        const fitPage = (m) => {
            const frame = m.dev.querySelector('iframe');
            if (!frame) return;
            const s = m.screen.clientWidth / m.d.vw;
            let h = Number(frame.dataset.h) || 3600;
            if (frame.dataset.loaded) {
                try {
                    const real = frame.contentDocument.documentElement.scrollHeight;
                    if (real > 600) h = Math.min(9000, real);
                } catch (e) { /* si el navegador no deja medirla, queda el alto por defecto */ }
                frame.dataset.h = h;
            }
            frame.style.height = `${h}px`;
            frame.style.transform = `scale(${s})`;
            frame.parentElement.style.height = `${Math.round(h * s)}px`;
        };
        const wake = () => {
            if (!woken) {
                woken = true;
                made.forEach(m => {
                    m.dev.querySelectorAll('[data-src]').forEach(el => {
                        if (el.tagName === 'IFRAME') el.addEventListener('load', () => { el.dataset.loaded = '1'; setTimeout(() => fitPage(m), 300); });
                        el.src = el.dataset.src;
                        el.removeAttribute('data-src');
                    });
                });
            }
            made.forEach(m => {
                m.dev.style.setProperty('--sh', `${m.screen.clientHeight}px`);
                fitPage(m);
            });
        };
        const on = () => { wake(); box.classList.add('is-live'); };
        const off = () => box.classList.remove('is-live');
        const card = box.closest('.project-card') || box;
        card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(); });
        card.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') off(); });
        card.addEventListener('focusin', on);
        card.addEventListener('focusout', (e) => { if (!card.contains(e.relatedTarget)) off(); });
        liveBoxes.push({ box, on, off, wake });
    });
    addEventListener('resize', () => liveBoxes.forEach(b => { if (b.box.classList.contains('is-live')) b.wake(); }));
    if (window.matchMedia('(hover: none)').matches && liveBoxes.length) {
        // En celular el dispositivo aparece solo cuando la tarjeta está a la vista
        const touchObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const item = liveBoxes.find(b => b.box === entry.target);
                if (item) (entry.isIntersecting ? item.on : item.off)();
            });
        }, { threshold: 0.65 });
        liveBoxes.forEach(b => touchObserver.observe(b.box));
    }

    // 11. Botones: la flecha avanza (rebote y brillo van en CSS)
    const arrowDir = { '↓': 'down', '↗': 'up', '→': 'right' };
    const wrapArrows = (root) => {
        (root || document).querySelectorAll('.hero__btn span, .news-card__btn, .contact-form__btn').forEach(el => {
            if (el.querySelector('.btn-arrow') || el.children.length) return;
            const m = el.textContent.match(/^(.*?)\s*([↓↗→])\s*$/);
            if (!m) return;
            el.innerHTML = `${escapeHtml(m[1])} <span class="btn-arrow" data-dir="${arrowDir[m[2]]}" aria-hidden="true">${m[2]}</span>`;
        });
    };
    window.pbeWrapArrows = wrapArrows;
    wrapArrows();
    document.addEventListener('langchange', () => wrapArrows());

    // 12. Fondo del inicio que responde al mouse o al dedo
    const heroEl = document.querySelector('.hero');
    if (heroEl) {
        let mx = -999, my = -999, litFrame = null, litTimer = null;
        const paint = () => {
            litFrame = null;
            heroEl.style.setProperty('--mx', `${mx}px`);
            heroEl.style.setProperty('--my', `${my}px`);
        };
        const moveTo = (x, y) => {
            const r = heroEl.getBoundingClientRect();
            mx = x - r.left;
            my = y - r.top;
            heroEl.classList.add('is-lit');
            if (!litFrame) litFrame = requestAnimationFrame(paint);
        };
        heroEl.addEventListener('pointermove', (e) => moveTo(e.clientX, e.clientY));
        heroEl.addEventListener('pointerdown', (e) => moveTo(e.clientX, e.clientY));
        heroEl.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) moveTo(t.clientX, t.clientY); }, { passive: true });
        const dim = () => { clearTimeout(litTimer); litTimer = setTimeout(() => heroEl.classList.remove('is-lit'), 600); };
        heroEl.addEventListener('pointerleave', dim);
        heroEl.addEventListener('touchend', dim, { passive: true });
    }
}

// ===== ANIMACIONES DE SCROLL (Intersection Observer) =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));


// ===== WEEKLY PULSE (GitHub Actions actualiza data/pulse.json cada lunes) =====
const newsGrid = document.getElementById('newsGrid');
// Portadas claras (tema claro fijo): fondo suave y texto oscuro del mismo tono
const pulseColors = [
    { bg: '#EEF2FF', ink: '#1E3A8A' },
    { bg: '#ECFDF5', ink: '#0F766E' },
    { bg: '#FFF7ED', ink: '#9A3412' }
];

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Las noticias guardadas pueden traer códigos como &#x201C; o &hellip;: se convierten a su carácter real.
// Se hace con una tabla propia, sin innerHTML, y después igual se escapa al pintar.
const PULSE_NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–',
    lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', copy: '©', reg: '®', trade: '™', middot: '·' };
function decodeEntities(value) {
    const one = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
        if (e[0] === '#') {
            const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1));
            return Number.isInteger(n) && n > 0 && n <= 0x10FFFF ? String.fromCodePoint(n) : m;
        }
        const v = PULSE_NAMED[e.toLowerCase()];
        return v === undefined ? m : v;
    });
    return one(one(String(value || '')));
}
const pulseText = value => escapeHtml(decodeEntities(value));

// Portadas con motion del Weekly Pulse, hechas con la noticia de la semana (sin fotos de otros sitios).
// Una dirección distinta en cada tarjeta: aurora de color, pantallas apiladas y palabra que entra.
const PULSE_ART = ['aurora', 'stack', 'kinetic'];
// Colores fuertes por tarjeta (sobre el fondo claro de cada portada)
const PULSE_ACCENTS = [
    ['#6366F1', '#EC4899', '#22D3EE'],
    ['#0F766E', '#10B981', '#3B82F6'],
    ['#EA580C', '#E11D48', '#F59E0B']
];
function pulseArt(kind, n, i) {
    const [a1, a2, a3] = PULSE_ACCENTS[i % PULSE_ACCENTS.length];
    const vars = `--a1:${a1};--a2:${a2};--a3:${a3}`;
    if (kind === 'aurora') {
        // Manchas de color vivo que se mueven lento y siguen al mouse
        return `<div class="pa pa--aurora" style="${vars}" aria-hidden="true"><i></i><i></i><i></i></div>`;
    }
    if (kind === 'stack') {
        // Pantallas apiladas en perspectiva que se separan al aparecer y se inclinan con el mouse
        const card = c => `<div class="pa-card pa-card--${c}"><b></b><b></b><b></b></div>`;
        return `<div class="pa pa--stack" style="${vars}" aria-hidden="true"><div class="pa-stack__plane">${card(1)}${card(2)}${card(3)}</div></div>`;
    }
    // Tipografía cinética: la palabra clave del titular entra letra por letra con un subrayado de color
    const words = String(n.title || '').split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 3);
    const word = (words.sort((x, y) => y.length - x.length)[0] || n.source || 'UX').toUpperCase().slice(0, 12);
    const fs = Math.max(30, Math.min(56, Math.floor(300 / (word.length * 0.68))));
    const letters = Array.from(word).map((ch, k) => `<i style="--k:${k}">${escapeHtml(ch)}</i>`).join('');
    return `<div class="pa pa--kinetic" style="${vars};--fs:${fs}px" aria-hidden="true"><span class="pa-k__word">${letters}<b class="pa-k__bar"></b></span></div>`;
}

function renderPulse(items) {
    const locale = currentLang === 'en' ? 'en-US' : 'es-CL';
    const btn = translations[currentLang]['pulse.btn'];
    newsGrid.innerHTML = items.slice(0, 3).map((n, i) => {
        const url = /^https:\/\//.test(n.url) ? n.url : '#';
        const date = n.date ? new Date(n.date).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
        return `
            <article class="news-card">
                <div class="news-card__cover" style="--cover:${pulseColors[i % pulseColors.length].bg};--cover-ink:${pulseColors[i % pulseColors.length].ink}">
                    <span class="news-card__cover-source">${pulseText(n.source)}</span>
                    <span class="news-card__cover-date">${escapeHtml(date)}</span>
                    ${pulseArt(PULSE_ART[i % PULSE_ART.length], { title: decodeEntities(n.title), source: decodeEntities(n.source) }, i)}
                </div>
                <div class="news-card__content">
                    <h3 class="news-card__title">${pulseText(n.title)}</h3>
                    <p class="news-card__summary">${n.summary ? pulseText(n.summary) : ''}</p>
                    <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="news-card__btn" data-i18n="pulse.btn">${escapeHtml(btn)}</a>
                </div>
            </article>`;
    }).join('');
    if (window.pbeWrapArrows) window.pbeWrapArrows(newsGrid);
    // La animación parte cuando la tarjeta aparece en pantalla
    const covers = newsGrid.querySelectorAll('.news-card__cover');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('is-live'); io.unobserve(e.target); }
        }), { threshold: 0.2 });
        covers.forEach(c => io.observe(c));
    } else {
        covers.forEach(c => c.classList.add('is-live'));
    }
    // Las portadas reaccionan al mouse (en celular se mueven solas)
    if (!prefersReducedMotion) covers.forEach(c => {
        c.addEventListener('pointermove', e => {
            const r = c.getBoundingClientRect();
            c.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
            c.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        });
        c.addEventListener('pointerleave', () => { c.style.setProperty('--mx', 0); c.style.setProperty('--my', 0); });
    });
}

function fetchWeeklyPulse() {
    if (!newsGrid || !window.fetch) return;
    fetch('data/pulse.json', { cache: 'no-cache' })
        .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
        .then(data => {
            if (data && Array.isArray(data.items) && data.items.length) renderPulse(data.items);
        })
        .catch(() => { /* si falla, quedan las noticias escritas en el HTML */ });
}

// Inicialización de Skills
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fetchWeeklyPulse);
} else {
    fetchWeeklyPulse();
}

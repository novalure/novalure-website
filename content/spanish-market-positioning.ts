import { pages, type HomeContent, type PageContent, type PageSection } from "@/content/pages";
import { relaunchCopy } from "@/content/relaunch-copy";
import type { PageKey } from "@/lib/i18n";

const spanishHomepageFaq = relaunchCopy.es.faq.map((item, index) =>
  index === relaunchCopy.es.faq.length - 1
    ? {
        q: "¿En qué mercados e idiomas trabaja NovaLure?",
        a: "Nuestro foco actual es España. NovaLure tiene su sede en Irlanda y trabaja también en Irlanda, el mercado DACH y con públicos internacionales. Desarrollamos materiales, campañas y procesos comerciales en español, inglés y alemán."
      }
    : item.q === "Ya trabajamos con una agencia inmobiliaria. ¿Es compatible?"
      ? {
          ...item,
          a: "Sí. Enviamos las consultas directamente a su equipo comercial o a su agente inmobiliario. Su equipo atiende a los compradores, organiza las visitas, negocia y cierra la venta."
        }
      : { ...item }
);

const spanishProcessSteps = relaunchCopy.es.steps.map((step, index) =>
  index === 3
    ? {
        ...step,
        t: "Campaña",
        d: "Campañas diseñadas para el mercado español, con alcance adicional entre compradores internacionales de Irlanda, DACH y Reino Unido cuando el proyecto lo requiere.",
        g: "Captación local e internacional, especialmente relevante para promociones costeras y destinos vacacionales."
      }
    : { ...step }
);

Object.assign(relaunchCopy.es as unknown as Record<string, unknown>, {
  kicker: "Sistemas internacionales de comercialización inmobiliaria para promotores y agencias en España",
  heroSub:
    "NovaLure aplica en España su experiencia en Irlanda, DACH y mercados internacionales. Creamos imágenes, preparamos el dossier y gestionamos las campañas. Las consultas llegan directamente a su equipo comercial o a su agente inmobiliario.",
  trust: "Con raíces en Irlanda · Activos en Irlanda, DACH e internacionalmente · Ahora en España",
  chipKicker: "Referencias · Mandatos en el mercado DACH",
  proofNote: "Resultados de referencia de nuestros mandatos en el mercado DACH — GRASL Immobilien",
  bauKicker: "Para promotores en España",
  bauH: "Su promoción necesita compradores preparados, no solo solicitudes.",
  procH: "Seis pasos. Metodología internacional. Aplicación local en España.",
  steps: spanishProcessSteps,
  procNote:
    "Puede contratar el recorrido completo o módulos concretos. El análisis del proyecto determina qué necesita su promoción en España y dónde aporta valor una captación internacional.",
  caseKicker: "Referencia internacional · Mercado DACH",
  c1t: "Situación inicial del mandato DACH",
  c1: "Contactos sin filtrar, sin priorización y con una previsión comercial limitada.",
  c2t: "Sistema implantado",
  c2: "Recorrido con cualificación, seguimiento y traspaso documentado al equipo comercial interno o al agente inmobiliario designado. La transferencia a un CRM ya existente del cliente se acuerda técnica y contractualmente para cada encargo.",
  c3t: "Resultado del mandato DACH",
  c3: "15–20 solicitudes cualificadas al mes, más de 110.000 EUR de volumen de comisiones y una cartera comercial más previsible.",
  mkKicker: "Para agencias inmobiliarias en España",
  mkH: "Demanda local e internacional con una misma disciplina comercial.",
  mkBody:
    "Para agencias españolas que comercializan promociones o quieren mejorar la calidad de sus solicitudes. NovaLure conecta posicionamiento, campaña, seguimiento y traspaso comercial para que el equipo reciba conversaciones preparadas, también cuando el comprador procede de Irlanda, DACH o Reino Unido.",
  mat1m: "Referencia de trabajo: promoción residencial en el mercado DACH",
  mat2m: "Referencia de trabajo: visualización y equipamiento",
  mat3m: "Ejemplo para España: dossier comercial y campaña",
  teamBody:
    "Franz Romih dirige cada mandato desde la primera evaluación hasta el traspaso comercial. NovaLure tiene su sede en Irlanda y reúne experiencia de Irlanda, DACH y mercados internacionales para aplicarla ahora a promotores y agencias en España.",
  pbBody:
    "Cómo convertir la presencia de una promoción en solicitudes cualificadas y conversaciones comerciales: proceso, métricas y traspaso. Adaptado al mercado español y a compradores internacionales.",
  finalSub:
    "Una evaluación concreta para promotores y agencias en España, con perspectiva local e internacional y sin una presentación comercial genérica.",
  footTag:
    "Sistemas internacionales de comercialización inmobiliaria aplicados al mercado español. Con raíces en Irlanda y experiencia en Irlanda, DACH y mercados internacionales.",
  faqH: "Lo que promotores y agencias en España preguntan antes de la primera conversación.",
  faq: spanishHomepageFaq
});

const home = pages.es.home as HomeContent;
pages.es.home = {
  ...home,
  eyebrow: "Sistemas internacionales de comercialización inmobiliaria para España",
  title: relaunchCopy.es.heroH1,
  seoTitle: "NovaLure España | Comercialización inmobiliaria internacional",
  description: relaunchCopy.es.heroSub,
  metaDescription:
    "NovaLure promociona obra nueva en España con imágenes y campañas. Las consultas llegan directamente a su equipo comercial o a su agente inmobiliario.",
  heroBullets: [
    "Solicitudes cualificadas para promociones y agencias en España",
    "Contexto comercial antes de la primera llamada",
    "Captación local con alcance internacional cuando el proyecto lo exige",
    "Traspaso comercial con prioridad y siguiente paso"
  ],
  audience: {
    title: "Para promotores y agencias en España que quieren convertir demanda en conversaciones comerciales.",
    cards: [
      {
        title: "Para promotores y equipos comerciales en España",
        body:
          "Presentamos su promoción a compradores locales e internacionales y enviamos las consultas a su equipo comercial o a su agente inmobiliario.",
        hrefKey: "developers",
        points: [
          "Relato, visualización y dossier comercial",
          "Cualificación por presupuesto, plazo y uso",
          "Traspaso comercial con siguiente paso"
        ]
      },
      {
        title: "Para agencias inmobiliarias en España",
        body:
          "Ordenamos solicitudes de vendedores y compradores para que el equipo distinga antes la curiosidad de una oportunidad real y pueda realizar un seguimiento coherente.",
        hrefKey: "agents",
        points: [
          "Posicionamiento y demanda local",
          "Compradores nacionales e internacionales",
          "Seguimiento y contexto más allá de los portales"
        ]
      }
    ]
  },
  problem: {
    ...home.problem,
    body:
      "En España, las solicitudes pueden llegar desde portales, campañas, recomendaciones y compradores internacionales. Sin una clasificación común, el equipo descubre demasiado tarde cuáles merecen atención. NovaLure convierte esa demanda en conversaciones útiles."
  },
  system: {
    title: "Metodología internacional, adaptada al recorrido comercial español.",
    body:
      "Integramos landing page, dossier comercial, preguntas de intención, seguimiento, CRM, informes y traspaso comercial. La estructura procede de nuestra experiencia en Irlanda, DACH y mercados internacionales y se adapta a cada promoción o agencia en España.",
    layers: [
      {
        label: "01",
        title: "Del mercado a la solicitud",
        body: "Se definen el público español, la promoción y los posibles segmentos internacionales antes de aumentar la inversión."
      },
      {
        label: "02",
        title: "Preguntas de precualificación",
        body: "Las preguntas identifican intención, presupuesto, plazo, uso e idioma antes de que el equipo invierta tiempo."
      },
      {
        label: "03",
        title: "Traspaso comercial preparado",
        body: "Su equipo comercial o su agente inmobiliario recibe los datos sobre el origen de la consulta, las preferencias del comprador y el siguiente paso."
      },
      {
        label: "04",
        title: "Implantación y mejora continua",
        body: "La calidad mejora con datos, feedback comercial y aprendizaje del mercado español, no solo con clics."
      }
    ]
  },
  playbookSection: {
    title: "El Playbook ayuda a detectar dónde pierde contexto el recorrido comercial.",
    body:
      "La edición en español muestra las brechas habituales entre presentación, solicitud, seguimiento y traspaso comercial para promotores y agencias en España."
  },
  process: {
    ...home.process,
    title: "Diagnóstico en España. Implantación con metodología internacional. Mejora continua.",
    body:
      "El alcance depende de la promoción, la zona, el público, la estructura comercial, el peso de compradores internacionales y la viabilidad económica."
  },
  team: {
    ...home.team,
    title: "Sede en Irlanda. Experiencia internacional. Aplicación directa en España.",
    body:
      "NovaLure combina conocimiento comercial inmobiliario, sistemas de captación y coordinación internacional. La metodología desarrollada en Irlanda, DACH y otros mercados se adapta a promotores y agencias que operan en España.",
    workstyle:
      "Franz dirige el diagnóstico, la arquitectura y la lógica comercial. Según el alcance participan especialistas en páginas de captación, analítica, CRM, campañas, visualización y contenidos. La responsabilidad por la calidad y el traspaso comercial permanece centralizada.",
    ireland:
      "NovaLure CLG tiene su sede en Irlanda y trabaja en español, inglés y alemán. Su foco actual es España, manteniendo actividad y experiencia en Irlanda, DACH y mercados internacionales."
  },
  faq: spanishHomepageFaq.map((item) => ({ question: item.q, answer: item.a })),
  finalCtaTitle: "Analicemos cómo aplicar una metodología comercial internacional a su proyecto en España."
};

type NonHomePageKey = Exclude<PageKey, "home">;

function updatePage(key: NonHomePageKey, patch: Partial<PageContent>) {
  pages.es[key] = {
    ...(pages.es[key] as PageContent),
    ...patch
  };
}

function polishSpanishLegalString(value: string) {
  return value
    .replace(/Company registration number:/gi, "Número de registro mercantil:")
    .replace(/Registration number:/gi, "Número de registro:")
    .replace(/Irish VAT number:/gi, "Número de IVA irlandés:")
    .replace(/Registered office:/gi, "Domicilio social:")
    .replace(/Place of registration:/gi, "Lugar de registro:")
    .replace(/Legal form:/gi, "Forma jurídica:")
    .replace(/Register:/gi, "Registro:")
    .replace(/Website:/gi, "Sitio web:")
    .replace(/Email:/gi, "Correo electrónico:")
    .replace(/Phone:/gi, "Teléfono:");
}

function localizeLegalSections(sections: PageSection[] = []) {
  return sections.map((section) => ({
    ...section,
    title: polishSpanishLegalString(section.title),
    body: polishSpanishLegalString(section.body),
    items: section.items
      ?.filter((item) => !/\/(?:de|en)(?:\/|$)/.test(item))
      .map(polishSpanishLegalString)
  }));
}

for (const key of ["imprint", "privacy", "cookies"] as const) {
  const current = pages.es[key] as PageContent;
  updatePage(key, {
    ...current,
    heroBullets: [
      "NovaLure CLG",
      "20 Harcourt Street, Dublin 2, D02 H364, Ireland",
      "Número de registro: 796735",
      "Número de IVA irlandés: 451718HH",
      "hello@novalure.eu"
    ],
    sections: localizeLegalSections(current.sections),
    metaDescription: current.description
  });
}

for (const key of Object.keys(pages.es) as PageKey[]) {
  const page = pages.es[key] as PageContent;
  if (!page.metaDescription) {
    page.metaDescription = page.description;
  }
}

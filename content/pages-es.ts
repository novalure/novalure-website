import { primaryPlaybooks } from "@/content/playbook-catalog";
import { relaunchCopy } from "@/content/relaunch-copy";
import { cookieSectionsEs, imprintSectionsEs, privacySectionsEs } from "@/content/legal-es";
import { createEulaPage } from "@/content/eula";
import { createVercelIntegrationEulaPage } from "@/content/vercel-integration-eula";
import type { FaqItem, HomeContent, PageContent, Playbook } from "@/content/pages";
import type { PageKey } from "@/lib/i18n";

export const playbooksEs: Playbook[] = primaryPlaybooks("es");

const hardFaqEs: FaqItem[] = [
  {
    question: "¿Por qué debería confiar en NovaLure si todavía no hay referencias públicas?",
    answer: "Porque no inventamos referencias. Mostramos ejemplos de traspaso, extractos del análisis y la lógica real de trabajo. Valore el sistema por su funcionamiento, no por una colección de logotipos sin verificar."
  },
  {
    question: "¿Ya trabajan con clientes?",
    answer: "Solo identificamos a un cliente cuando existe una autorización clara. Sin ella no mostramos nombres, logotipos ni referencias indirectas. Por eso utilizamos ejemplos y sistemas de demostración en lugar de pruebas ficticias."
  },
  {
    question: "¿Por qué no muestran logotipos de clientes?",
    answer: "Porque su uso exige una autorización expresa. Es preferible no mostrar una colección de logotipos que utilizar referencias sin una base clara."
  },
  {
    question: "¿NovaLure es una agencia de marketing?",
    answer: "Nos ocupamos del marketing de la promoción y enviamos las consultas de los compradores directamente a su equipo comercial o a su agente inmobiliario."
  },
  {
    question: "¿Garantiza NovaLure un número concreto de oportunidades?",
    answer: "No. Un volumen serio depende del mercado, la promoción, el presupuesto, la oferta, el momento y la ejecución comercial. NovaLure no vende cifras imaginarias; estructura un sistema para mejorar la calidad, priorización y entrega de las solicitudes."
  },
  {
    question: "¿Por qué no hay precios públicos?",
    answer: "Porque el alcance, los materiales existentes, el tipo de promoción, el volumen de consultas y el trabajo continuo varían considerablemente. Hablaremos del presupuesto disponible durante la conversación."
  },
  {
    question: "¿Cuánto cuesta aproximadamente un sistema de este tipo?",
    answer: "NovaLure no publica una tarifa cerrada. El trabajo depende de cada proyecto. Durante la conversación aclararemos el presupuesto disponible para la implantación, el acompañamiento continuo y, si procede, la inversión en medios."
  },
  {
    question: "¿Qué ocurre si la calidad de las solicitudes es baja?",
    answer: "Revisamos el origen, la presentación del proyecto, el formulario, la cualificación, el activo, el mercado, el presupuesto y el seguimiento. No existe una garantía de volumen, pero sí una lógica clara de mejora."
  },
  {
    question: "¿Necesitamos un equipo comercial propio?",
    answer: "No. Su equipo comercial o el agente inmobiliario que usted designe puede atender las consultas, organizar visitas, negociar las ofertas y cerrar la venta."
  },
  {
    question: "¿Qué necesitamos antes de empezar?",
    answer: "Una promoción o mercado concreto, público objetivo, activos disponibles, proceso actual, responsable de decisión, capacidad presupuestaria y una persona de contacto."
  },
  {
    question: "¿Trabajan de forma individual o con un equipo?",
    answer: "NovaLure está dirigida por su responsable de equipo. Franz lidera el diagnóstico y la arquitectura del sistema. Según el alcance participan especialistas en páginas, CRM, medición, campañas, rendimiento o contenidos."
  },
  {
    question: "¿Por qué NovaLure tiene su base en Irlanda?",
    answer: "NovaLure es una empresa con raíces en Irlanda y orientación internacional. La base irlandesa proporciona un marco contractual europeo claro y el equipo mantiene proximidad operativa con los mercados DACH, Reino Unido y otros mercados internacionales."
  },
  {
    question: "¿Es una estructura adecuada para clientes de la Unión Europea?",
    answer: "NovaLure opera en un contexto de la UE y utiliza procesos estructurados. Los detalles contractuales, de privacidad y de herramientas se aclaran antes de iniciar cada encargo."
  },
  {
    question: "¿Por qué no basta con una web convencional?",
    answer: "Una web presenta. Un sistema comercial continúa el recorrido: cualifica, realiza seguimiento, prepara el traspaso y hace visible el siguiente paso."
  },
  {
    question: "¿Por qué no bastan Meta Ads o Google Ads?",
    answer: "Los anuncios generan atención. Sin una página adecuada, cualificación, seguimiento y traspaso, el resultado suele ser volumen sin oportunidades comerciales utilizables."
  },
  {
    question: "¿Qué diferencia a NovaLure de otras agencias de marketing inmobiliario?",
    answer: "NovaLure no parte de la estética de la campaña ni del coste del clic, sino de las conversaciones cualificadas. Importa que el origen, interés, plazo, encaje presupuestario y siguiente paso sean visibles antes de la primera llamada."
  },
  {
    question: "¿Cuándo no es NovaLure el socio adecuado?",
    answer: "Cuando no existe una promoción o mercado concreto, presupuesto ni voluntad de realizar un seguimiento estructurado. NovaLure no está pensada para campañas de imagen o alcance sin un objetivo comercial."
  },
  {
    question: "¿Qué recibimos después del análisis del proyecto?",
    answer: "Una valoración del recorrido actual, los puntos débiles identificados y una recomendación sobre si conviene implantar y mejorar el sistema. El análisis aporta claridad sobre el siguiente paso, no una estrategia completa gratuita."
  },
  {
    question: "¿Cuándo no compensa implantar el sistema?",
    answer: "Cuando no hay una promoción, mercado, presupuesto de medios o ejecución, seguimiento ni objetivo comercial claro."
  }
];

const homeEs: HomeContent = {
  key: "home",
  locale: "es",
  template: "home",
  eyebrow: "Comercialización de promociones inmobiliarias con una estructura de ventas clara",
  title: relaunchCopy.es.heroH1,
  seoTitle: "NovaLure | Comercialización de promociones inmobiliarias",
  description: relaunchCopy.es.heroSub,
  metaDescription: "NovaLure promociona obra nueva en Irlanda con imágenes y campañas. Las consultas llegan directamente a su equipo comercial o a su agente inmobiliario.",
  primaryCta: { label: "Solicitar un análisis del proyecto", target: "contact", anchor: "book-audit" },
  secondaryCta: { label: "Descargar el Playbook", target: "playbooks", variant: "subtle" },
  heroBullets: [
    "Menos tiempo dedicado a solicitudes sin cualificar",
    "Más contexto antes de la primera llamada",
    "Priorización clara dentro del sistema",
    "Para promotores, equipos comerciales y agencias inmobiliarias"
  ],
  audience: {
    title: "Para empresas inmobiliarias que necesitan convertir antes sus solicitudes en conversaciones cualificadas.",
    cards: [
      {
        title: "Para promotores y equipos comerciales",
        body: "Su equipo comercial o su agente inmobiliario ve qué vivienda interesa a cada comprador y cómo prefiere que se pongan en contacto con él.",
        hrefKey: "developers",
        points: ["Recorrido según tipología y público", "Preguntas sobre presupuesto, plazo y uso", "Traspaso preparado con siguiente paso"]
      },
      {
        title: "Para agencias y equipos inmobiliarios",
        body: "Cuando las solicitudes de vendedores y compradores llegan sin prioridad, el equipo pierde tiempo. NovaLure separa la curiosidad de una intención real de vender o comprar.",
        hrefKey: "agents",
        points: ["Vendedores con grado de madurez claro", "Compradores con lógica de búsqueda", "Seguimiento y contexto más allá de los portales"]
      }
    ]
  },
  problem: {
    title: "Muchas empresas inmobiliarias no tienen un problema de contactos. Tienen un problema de clasificación.",
    body: "Las solicitudes llegan, pero el equipo comercial descubre demasiado tarde cuáles merecen atención. Cada contacto sin cualificar consume tiempo. NovaLure crea la estructura que convierte la demanda en conversaciones útiles.",
    points: [
      { title: "Los contactos sin filtrar consumen tiempo", body: "Si el presupuesto, el plazo o la motivación solo se descubren durante la llamada, la pérdida se produjo antes." },
      { title: "El coste por contacto no es el flujo comercial", body: "Más solicitudes no resuelven nada si las inadecuadas llegan primero al equipo." },
      { title: "La dependencia de portales sigue siendo un riesgo", body: "Los portales aportan alcance, pero no una lógica propia de cualificación, traspaso y seguimiento." }
    ]
  },
  system: {
    title: "La estructura NovaLure conecta presencia, solicitud y conversación cualificada.",
    body: "Integra página de destino, preguntas de intención, traspaso preparado, seguimiento e informes. Los anuncios pueden formar parte del recorrido, pero no son el producto.",
    layers: [
      { label: "01", title: "Del clic a la solicitud", body: "El público, la promoción o el mercado y las preguntas clave se definen antes de aumentar el presupuesto." },
      { label: "02", title: "Preguntas de precualificación", body: "Las preguntas identifican intención real antes de que el equipo invierta tiempo en una conversación." },
      { label: "03", title: "Traspaso preparado", body: "Origen, motivación, plazo, presupuesto y siguiente paso son visibles, no solo el nombre y el teléfono." },
      { label: "04", title: "Implantación y mejora continua", body: "La calidad mejora mediante conversaciones, comentarios e informes, no únicamente mediante clics." }
    ]
  },
  modules: {
    title: "Qué aporta NovaLure",
    items: [
      { title: "Cualificar", audience: "Módulo esencial", body: "Planteamos las preguntas que hacen visible la intención real de compra o venta." },
      { title: "Traspasar", audience: "Módulo esencial", body: "Su equipo comercial o su agente inmobiliario recibe los datos de contacto, el origen de la consulta y las preferencias del comprador." },
      { title: "Priorizar", audience: "Módulo esencial", body: "Las solicitudes se ordenan por encaje, plazo y presupuesto para empezar por las conversaciones correctas." },
      { title: "Mejorar", audience: "Módulo esencial", body: "La calidad se optimiza de forma continua mediante feedback comercial e informes." }
    ]
  },
  playbookSection: {
    title: "El Playbook es el segundo paso, no la venta principal.",
    body: "Si todavía no está preparado para un análisis, el Playbook muestra dónde se pierde contexto antes de que la consulta llegue a su equipo comercial o a su agente inmobiliario. La vía directa sigue siendo el análisis de 30 minutos."
  },
  beforeAfter: {
    beforeTitle: "Antes de NovaLure",
    afterTitle: "Después de estructurar el recorrido",
    before: ["Formularios sin contexto", "Coste por contacto sin visión comercial", "Seguimiento dependiente de personas", "CRM sin contexto", "Clasificación manual"],
    after: ["Origen, segmento y plazo visibles", "Oportunidades priorizadas", "Seguimiento por segmento", "Nota de traspaso antes de la llamada", "Mejora basada en calidad"]
  },
  process: {
    id: "proceso",
    title: "Primero diagnóstico. Después implantación. A continuación, mejora continua.",
    body: "NovaLure no vende un paquete estándar. El alcance depende del problema, el mercado, la lógica del proyecto, la estructura comercial y la viabilidad económica.",
    steps: ["Análisis del proyecto", "Definir el cuello de botella", "Concretar el alcance", "Construir el recorrido", "Configurar el traspaso", "Lanzar", "Mejorar la calidad"]
  },
  team: {
    id: "equipo",
    title: "Creado desde la perspectiva comercial inmobiliaria, no desde la campaña.",
    body: "NovaLure se centra en un problema sencillo: muchas solicitudes llegan al equipo comercial sin contexto suficiente. Creamos sistemas que conectan demanda, cualificación, traspaso y seguimiento para reconocer antes qué conversaciones merecen prioridad.",
    pillars: [
      "Primero la conversación comercial; después la lógica de campaña.",
      "Conversaciones inmobiliarias cualificadas en lugar de un simple recuento de contactos.",
      "Contexto antes de la primera llamada: origen, motivación, plazo, presupuesto y siguiente paso.",
      "Análisis antes de la propuesta: el alcance se define tras el diagnóstico.",
      "Su equipo comercial o el agente inmobiliario que designe atiende a los compradores desde la primera llamada hasta la venta."
    ],
    founder: "Franz Romih — Dirección de equipo: diagnóstico, arquitectura del sistema y priorización comercial",
    workstyle: "Franz dirige el diagnóstico, la arquitectura y la lógica comercial. Según el alcance participan especialistas en páginas, medición, CRM, campañas y contenidos. La responsabilidad por el sistema, la calidad y el traspaso permanece centralizada.",
    ireland: "NovaLure es una empresa con raíces en Irlanda y orientación internacional. Opera en Irlanda, Reino Unido, DACH y otros mercados con interlocutores claros, base contractual definida, herramientas conformes con el RGPD y entregables concretos."
  },
  faq: hardFaqEs,
  finalCtaTitle: "Analicemos dónde pierde tiempo comercial su recorrido actual."
};

function legalEs(key: "imprint" | "privacy" | "cookies"): PageContent {
  const titles = { imprint: "Aviso legal", privacy: "Política de privacidad", cookies: "Política de cookies" };
  const descriptions = {
    imprint: "Información detallada sobre NovaLure CLG conforme al Derecho societario irlandés y las normas europeas de comercio electrónico.",
    privacy: "Información detallada sobre el tratamiento de datos personales por NovaLure CLG conforme al Derecho irlandés, el RGPD y las normas de ePrivacy.",
    cookies: "Información sobre cookies, seguimiento y servicios externos utilizados en el sitio web de NovaLure."
  };
  const sections = key === "imprint" ? imprintSectionsEs : key === "privacy" ? privacySectionsEs : cookieSectionsEs;
  return {
    key,
    locale: "es",
    template: "legal",
    eyebrow: "Información legal",
    title: titles[key],
    seoTitle: `${titles[key]} | NovaLure`,
    description: descriptions[key],
    primaryCta: { label: "Solicitar un análisis del proyecto", target: "contact", anchor: "book-audit" },
    secondaryCta: { label: "Descargar el Playbook", target: "playbooks" },
    heroBullets: ["NovaLure CLG", "20 Harcourt Street, Dublin 2, D02 H364, Ireland", "Registration number: 796735", "Irish VAT number: 451718HH", "hello@novalure.eu"],
    sections
  };
}

export const pagesEs: Record<PageKey, PageContent | HomeContent> = {
  home: homeEs,
  developers: {
    key: "developers",
    locale: "es",
    template: "audience",
    eyebrow: "Para promotores en Irlanda",
    title: "Despierte interés antes del lanzamiento.",
    seoTitle: "Marketing de obra nueva en Irlanda | NovaLure",
    description:
      "Creamos imágenes a partir de sus planos, gestionamos las campañas y enviamos las consultas directamente a su equipo comercial o a su agente inmobiliario.",
    metaDescription:
      "NovaLure promociona obra nueva en Irlanda con imágenes y anuncios en Google y Meta. Las consultas llegan a su equipo comercial o a su agente inmobiliario.",
    primaryCta: { label: "Hablemos de su proyecto", target: "contact", anchor: "formular" },
    secondaryCta: { label: "Cómo trabajamos", target: "developers", anchor: "inhalt" },
    heroBullets: [],
    sections: [
      {
        title: "Del plano a la imagen",
        body: "A partir de los planos y la memoria de calidades, mostramos a los compradores cómo se distribuyen las estancias y qué aspecto tendrán los acabados."
      },
      {
        title: "Lanzamos la campaña",
        body: "Anunciamos en Google y Meta las viviendas que va a sacar a la venta. Usted fija el presupuesto."
      },
      {
        title: "Directamente a su equipo",
        body: "Su equipo comercial o su agente inmobiliario ve quién se interesa por cada vivienda y si prefiere una llamada o una visita. Usted puede ver de qué campaña procede cada consulta."
      }
    ],
    faq: [
      {
        question: "¿Cuándo podemos empezar?",
        answer: "Podemos empezar antes de que esté lista la vivienda piloto. Envíenos el plano de situación, los planos de las viviendas y la fecha prevista de lanzamiento."
      },
      {
        question: "¿Podemos mantener nuestra web y seguir vendiendo como hasta ahora?",
        answer: "Sí. Podemos usar su web actual o crear una web específica para la promoción si lo desea. Su equipo comercial o su agente inmobiliario contacta con los interesados, evalúa su perfil, organiza las visitas, negocia las ofertas y se encarga de la venta. NovaLure se dedica exclusivamente al marketing."
      },
      {
        question: "¿Cómo se pagan los honorarios y la publicidad?",
        answer: "La puesta en marcha de la campaña se paga una sola vez. No hay cuota mensual. La publicidad se paga aparte, directamente a las plataformas."
      },
      {
        question: "¿Cómo se atribuye una venta a una campaña?",
        answer: "Antes del lanzamiento acordamos los criterios para vincular una venta cerrada con una consulta concreta de la campaña. Tras la puesta en marcha, solo cobramos honorarios por las ventas cerradas que cumplan esos criterios."
      }
    ]
  },
  agents: {
    key: "agents",
    locale: "es",
    template: "audience",
    eyebrow: "Para agencias inmobiliarias en Irlanda",
    title: "Sus clientes. Su venta.",
    seoTitle: "Marketing de obra nueva para agencias en Irlanda | NovaLure",
    description:
      "¿Vende obra nueva por encargo de un promotor? Creamos las imágenes, gestionamos las campañas y enviamos las consultas de los compradores a su equipo.",
    metaDescription:
      "NovaLure promociona obra nueva en Irlanda para promotores y agencias. Su equipo atiende a los compradores desde la primera llamada hasta la venta.",
    primaryCta: { label: "Hablemos de su proyecto", target: "contact", anchor: "formular" },
    secondaryCta: { label: "Ver un ejemplo de consulta", target: "handover" },
    heroBullets: [],
    sections: [
      {
        title: "Un primer vistazo al interior",
        body: "Creamos imágenes a partir de los planos del promotor. Así puede mostrar a los compradores la distribución y los acabados antes de que termine la obra."
      },
      {
        title: "Anuncios para cada fase",
        body: "Su agencia y el promotor deciden qué viviendas salen a la venta y cuándo. Nosotros las anunciamos en Google y Meta."
      },
      {
        title: "Directamente a su equipo",
        body: "Le enviamos las consultas de los compradores. Su equipo los atiende personalmente, organiza las visitas, negocia las ofertas y cierra la venta."
      }
    ],
    faq: [
      {
        question: "¿Qué necesitan para empezar?",
        answer: "Necesitamos el plano de situación, los planos de las viviendas, la memoria de calidades y la fecha prevista de lanzamiento. Acordamos con su agencia quién recibirá las consultas."
      },
      {
        question: "¿Podemos usar la web del promotor?",
        answer: "Sí. Podemos dirigir los anuncios a la página de la promoción o crear una web específica si la necesitan."
      },
      {
        question: "¿Qué datos recibimos con cada consulta?",
        answer: "Reciben los datos que facilita el comprador, como la vivienda que le interesa, cuándo espera comprar y a qué hora prefiere que le llamen."
      },
      {
        question: "¿Quién concierta la visita?",
        answer: "Su equipo hace la primera llamada, resuelve las dudas del comprador sobre la vivienda y acuerda con él una fecha para la visita."
      }
    ]
  },
  playbooks: {
    key: "playbooks",
    locale: "es",
    template: "playbooks",
    eyebrow: "Playbook",
    title: "Guías gratuitas para promotores y agencias inmobiliarias",
    seoTitle: "Guías para promotores y agencias inmobiliarias | NovaLure",
    description:
      "Tres guías prácticas para el lanzamiento de obra nueva en Irlanda, la primera visita y la atención a compradores internacionales.",
    metaDescription:
      "Descargue las guías de obra nueva en Irlanda. Identifique la campaña que originó una venta, prepare una visita o planifique una llamada internacional.",
    primaryCta: { label: "Descargar el Playbook", target: "playbooks", anchor: "anfrage" },
    secondaryCta: { label: "Solicitar un análisis", target: "contact", anchor: "book-audit" },
    heroBullets: ["Vincular una venta a su campaña", "Preparar una visita", "Planificar una llamada internacional"]
  },
  contact: {
    key: "contact",
    locale: "es",
    template: "contact",
    eyebrow: "Análisis del proyecto",
    title: "Hablemos de su promoción en Irlanda",
    seoTitle: "Hablemos de su promoción en Irlanda | NovaLure",
    description:
      "Cuéntenos qué viviendas va a lanzar en Irlanda. Hablaremos de imágenes, campañas y cómo enviar las consultas a su equipo comercial o a su agente inmobiliario.",
    metaDescription:
      "¿Prepara una promoción en Irlanda? Hable con NovaLure sobre imágenes, campañas y el envío de consultas a su equipo comercial o a su agente inmobiliario.",
    primaryCta: { label: "Solicitar un análisis del proyecto", target: "contact", anchor: "book-audit" },
    secondaryCta: { label: "Descargar el Playbook", target: "playbooks" },
    heroBullets: ["Valorar el recorrido", "Identificar puntos débiles", "Aclarar el siguiente paso"]
  },
  handover: {
    key: "handover",
    locale: "es",
    template: "handover",
    eyebrow: "Ejemplo de consulta",
    title: "Del clic a la llamada.",
    seoTitle: "Cómo enviamos las consultas de compradores | NovaLure",
    description:
      "Una compradora quiere visitar un piso con terraza. Vea cómo llega su consulta desde la web de la promoción a su equipo comercial o a su agente inmobiliario.",
    metaDescription:
      "Vea en este ejemplo ficticio cómo enviamos una consulta a su equipo comercial o a su agente inmobiliario y qué datos ayudan a preparar la primera llamada.",
    primaryCta: { label: "Hablemos de su proyecto", target: "contact", anchor: "formular" },
    secondaryCta: { label: "Para agencias inmobiliarias", target: "agents" },
    heroBullets: [],
    sections: [
      {
        title: "La consulta",
        body: "Una compradora llega a la web de la promoción a través de un anuncio. Busca un piso de dos dormitorios con terraza y quiere comprar en los próximos tres meses."
      },
      {
        title: "El envío de la consulta",
        body: "Enviamos los datos a su equipo comercial o a su agente inmobiliario. Su equipo ve que la compradora desea visitar el piso y prefiere que la llamen por la tarde."
      },
      {
        title: "La llamada",
        body: "Su equipo llama por la tarde, resuelve las dudas de la compradora y acuerda con ella una fecha para visitar el piso."
      }
    ]
  },
  playbookThanks: {
    key: "playbookThanks",
    locale: "es",
    template: "thank-you",
    eyebrow: "Playbook",
    title: "Su guía está lista.",
    seoTitle: "Guía solicitada | NovaLure",
    description:
      "Le hemos enviado el enlace de descarga por correo electrónico. Si también ha solicitado recibir novedades, recibirá otro correo para confirmar la suscripción.",
    metaDescription:
      "Busque en su correo el enlace al PDF. Puede descargar la guía sin ninguna confirmación adicional.",
    primaryCta: { label: "Ver todas las guías", target: "playbooks" },
    secondaryCta: { label: "Volver al inicio", target: "home" },
    heroBullets: []
  },
  auditThanks: {
    key: "auditThanks",
    locale: "es",
    template: "thank-you",
    eyebrow: "Consulta sobre su proyecto",
    title: "Hemos recibido su consulta.",
    seoTitle: "Consulta recibida | NovaLure",
    description:
      "Le escribiremos por correo electrónico para indicarle el siguiente paso. Aún no se ha reservado ninguna cita.",
    metaDescription:
      "NovaLure ha recibido su consulta. Le indicaremos por correo electrónico el siguiente paso. Aún no se ha reservado ninguna cita.",
    primaryCta: { label: "Volver al inicio", target: "home" },
    secondaryCta: { label: "Ver las guías", target: "playbooks" },
    heroBullets: []
  },
  imprint: legalEs("imprint"),
  privacy: legalEs("privacy"),
  cookies: legalEs("cookies"),
  eula: createEulaPage("es"),
  vercelIntegrationEula: createVercelIntegrationEulaPage("es")
};

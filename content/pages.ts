import { type Locale, type PageKey } from "@/lib/i18n";
import { relaunchCopy } from "@/content/relaunch-copy";
import { pagesEs, playbooksEs } from "@/content/pages-es";
import { createEulaPage } from "@/content/eula";
import { createVercelIntegrationEulaPage } from "@/content/vercel-integration-eula";

export type Cta =
  | {
      label: string;
      target: PageKey;
      anchor?: string;
      variant?: "button" | "subtle";
    }
  | {
      label: string;
      href: string;
      variant?: "button" | "subtle";
    };

export type FaqItem = {
  question: string;
  answer: string;
};

export type PlaybookKey = "developer" | "agent";

export type Playbook = {
  key: PlaybookKey;
  title: string;
  subtitle: string;
  learns: string[];
};

export type PageSection = {
  eyebrow?: string;
  title: string;
  body: string;
  items?: string[];
  links?: { label: string; href: string }[];
};

export type PageContent = {
  key: PageKey;
  locale: Locale;
  template: "home" | "audience" | "playbooks" | "contact" | "legal" | "thank-you" | "handover";
  title: string;
  seoTitle: string;
  description: string;
  metaDescription?: string;
  eyebrow: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  heroBullets: string[];
  sections?: PageSection[];
  faq?: FaqItem[];
  finalCtaTitle?: string;
};

export type HomeContent = PageContent & {
  template: "home";
  audience: {
    title: string;
    cards: { title: string; body: string; hrefKey: "developers" | "agents"; points: string[] }[];
  };
  problem: { title: string; body: string; points: { title: string; body: string }[] };
  system: { title: string; body: string; layers: { label: string; title: string; body: string }[] };
  modules: { title: string; items: { title: string; audience: string; body: string }[] };
  playbookSection: { title: string; body: string };
  beforeAfter: { beforeTitle: string; afterTitle: string; before: string[]; after: string[] };
  process: { id: string; title: string; body: string; steps: string[] };
  team: { id: string; title: string; body: string; pillars: string[]; founder: string; workstyle: string; ireland: string };
};

const labels = {
  en: {
    audit: "Request a Project Check",
    handover: "View example handover",
    playbook: "Download playbook",
    developerPlaybook: "Developer Project Playbook",
    agentPlaybook: "Real Estate Agent Lead Playbook"
  },
  de: {
    audit: "Projekt-Check anfragen",
    handover: "Beispiel-Handover ansehen",
    playbook: "Playbook herunterladen",
    developerPlaybook: "Bauträger-Projekt-Playbook",
    agentPlaybook: "Makler-Lead-Playbook"
  },
  es: {
    audit: "Solicitar un análisis del proyecto",
    handover: "Ver un ejemplo de traspaso",
    playbook: "Descargar el Playbook",
    developerPlaybook: "Playbook para promotores inmobiliarios",
    agentPlaybook: "Playbook de captación para agencias inmobiliarias"
  }
};

export const playbooks: Record<Locale, Playbook[]> = {
  en: [
    {
      key: "developer",
      title: labels.en.developerPlaybook,
      subtitle: "A practical system map for turning project demand into qualified buyer conversations.",
      learns: [
        "How to structure the project path before media spend scales",
        "Where buyer intent should be filtered before sales handover",
        "Which handover context your sales team needs before the first call"
      ]
    },
    {
      key: "agent",
      title: labels.en.agentPlaybook,
      subtitle: "A field guide for agents who want owned seller and buyer demand beyond portals.",
      learns: [
        "How to separate portal dependency from owned demand",
        "What seller and buyer lead flows need to qualify intent",
        "How follow-up structure protects serious opportunities"
      ]
    }
  ],
  de: [
    {
      key: "developer",
      title: labels.de.developerPlaybook,
      subtitle: "Eine praktische Systemkarte, um Projektnachfrage in qualifizierte Käufergespräche zu verwandeln.",
      learns: [
        "Wie ein Projektweg aufgebaut wird, bevor Media-Budget skaliert",
        "Wo Kaufabsicht vor der Vertriebsübergabe gefiltert werden sollte",
        "Welchen Übergabekontext Ihr Vertrieb vor dem ersten Gespräch braucht"
      ]
    },
    {
      key: "agent",
      title: labels.de.agentPlaybook,
      subtitle: "Ein Leitfaden für Makler, die eigene Verkäufer- und Käufernachfrage jenseits von Portalen aufbauen wollen.",
      learns: [
        "Wie Sie Portalabhängigkeit von eigener Nachfrage trennen",
        "Welche Filter Verkäufer- und Käufer-Leads wirklich brauchen",
        "Wie strukturierte Nachverfolgung ernsthafte Chancen schützt"
      ]
    }
  ],
  es: playbooksEs
};

const hardFaq: Record<Locale, FaqItem[]> = {
  de: [
    {
      question: "Warum sollte ich NovaLure vertrauen, wenn es noch keine öffentlichen Referenzen gibt?",
      answer: "Weil wir keine Referenzen erfinden. Stattdessen zeigen wir Beispiel-Handover, Projekt-Check-Auszüge und echte Arbeitslogik. Entscheiden Sie anhand der Systemlogik, nicht anhand erfundener Logos."
    },
    {
      question: "Haben Sie schon Kunden?",
      answer: "Wir nennen Kunden nur, wenn eine saubere Freigabe vorliegt. Ohne Freigabe zeigen wir keine Logos, keine Namen und keine indirekten Hinweise. Deshalb arbeitet NovaLure mit Beispiel-Artefakten und Demo-Systemen statt Fake-Proof."
    },
    {
      question: "Warum nennen Sie keine Kundenlogos?",
      answer: "Weil Logos nur mit sauberer Freigabe verwendet werden. Keine Logo-Wand ist besser als eine unklare Logo-Wand."
    },
    {
      question: "Ist NovaLure eine Marketingagentur?",
      answer: "Nicht im klassischen Sinn. Kampagnen können Teil des Systems sein, aber das Ziel ist nicht Werbung allein. Das Ziel ist ein sauberer Weg vom Projektauftritt über Nachfrage und Nachfassen bis zur vorbereiteten Übergabe."
    },
    {
      question: "Garantiert NovaLure eine bestimmte Anzahl Leads?",
      answer: "Nein. Eine seriöse Lead-Zahl hängt von Markt, Projekt, Budget, Angebot, Timing und Vertrieb ab. NovaLure verkauft keine Fantasiezahlen, sondern ein System, das Anfragequalität, Priorisierung und Vertriebsübergabe verbessert."
    },
    {
      question: "Warum gibt es keine öffentlichen Preise?",
      answer: "Weil Umfang, vorhandene Materialien, Projektart, Anfrageaufkommen und laufender Aufwand stark variieren. Den Budgetrahmen klären wir im weiteren Gespräch gemeinsam."
    },
    {
      question: "Was kostet so ein System ungefähr?",
      answer: "NovaLure veröffentlicht keine feste Preisliste. Der Aufwand hängt vom Vorhaben ab. Im weiteren Gespräch klären wir, welcher Budgetrahmen für Aufbau, laufende Betreuung und gegebenenfalls Medienbudget zur Verfügung steht."
    },
    {
      question: "Was passiert, wenn keine guten Leads kommen?",
      answer: "Dann wird geprüft: Quelle, Projektauftritt, Formular, Qualifizierung, Asset, Markt, Budget und Nachfassen. Es gibt keine Lead-Garantie, aber eine klare Verbesserungslogik."
    },
    {
      question: "Brauchen wir ein eigenes Sales Team?",
      answer: "Nicht zwingend. Wenn bereits ein Vertriebsteam besteht, sorgt NovaLure dafür, dass es weniger Rohleads sortiert und schneller mit qualifizierten Chancen spricht. Wenn noch keine klare Sales-Struktur vorhanden ist, kann NovaLure den Prozess, die Qualifizierung, das Follow-up und die Übergabe operativ mit aufbauen."
    },
    {
      question: "Was brauche ich vor dem Start?",
      answer: "Projekt oder Marktgebiet, Zielgruppe, vorhandene Assets, aktueller Lead-Prozess, Entscheidungsperson, Budgetfreigabe und Ansprechpartner."
    },
    {
      question: "Arbeiten Sie alleine oder mit einem Team?",
      answer: "NovaLure wird durch die Teamleitung geführt. Franz führt Diagnose und Systemlogik. Spezialisten oder Partner können für Umsetzungsteile wie Landingpage, CRM, Tracking, Performance oder Content eingebunden werden."
    },
    {
      question: "Warum hat NovaLure seine Basis in Irland?",
      answer: "NovaLure ist ein in Irland verwurzeltes Unternehmen mit internationaler Ausrichtung. Die irische Basis schafft eine klare EU-Vertragsgrundlage, während die deutschsprachige Teamleitung operative Nähe zum DACH-Markt sicherstellt. Vertrags-, Datenschutz- und Tooldetails werden vor Mandatsbeginn sauber geklärt."
    },
    {
      question: "Ist das für DACH-Kunden rechtlich und operativ sauber?",
      answer: "NovaLure arbeitet im EU-Kontext und nutzt strukturierte Prozesse. Vertrags-, Datenschutz- und Tooldetails werden vor Mandatsbeginn sauber geklärt."
    },
    {
      question: "Warum reicht eine normale Website nicht?",
      answer: "Eine Website präsentiert. Ein Sales-System führt weiter: qualifizieren, nachfassen, übergeben und sichtbar machen, was als Nächstes passieren muss."
    },
    {
      question: "Warum reicht Meta oder Google Ads nicht?",
      answer: "Ads erzeugen Aufmerksamkeit. Ohne Projektseite, Qualifizierung, Nachfassen und Übergabe entsteht oft Volumen, aber keine nutzbare Verkaufschance."
    },
    {
      question: "Was unterscheidet NovaLure von Immo-Marketing-Agenturen?",
      answer: "NovaLure fokussiert nicht zuerst auf Kampagnenästhetik oder Klickpreise, sondern auf qualifizierte Immobiliengespräche. Entscheidend ist, ob Quelle, Interesse, Timing, Budgetnähe und nächster Schritt vor dem ersten Gespräch sichtbar sind."
    },
    {
      question: "Wann ist NovaLure nicht der richtige Partner?",
      answer: "Wenn kein Projekt, kein Marktgebiet, kein Budget und keine Bereitschaft zur strukturierten Nachverfolgung vorhanden sind. NovaLure eignet sich nicht für reine Logo-, Image- oder Reichweitenkampagnen ohne Vertriebsziel."
    },
    {
      question: "Was bekomme ich nach dem Projekt-Check?",
      answer: "Eine Einschätzung des aktuellen Projekt- und Lead-Wegs, identifizierte Schwachstellen und eine Empfehlung, ob Aufbau plus laufende Verbesserung sinnvoll ist. Der Check liefert Klarheit über den nächsten Schritt, aber keine kostenlose Komplettstrategie."
    },
    {
      question: "Wann lohnt sich ein Aufbau nicht?",
      answer: "Wenn kein Projekt, kein Marktgebiet, kein Media- oder Umsetzungsbudget, kein Nachfassen oder kein klares Ziel vorhanden ist."
    }
  ],
  en: [
    {
      question: "Why should I trust NovaLure without public references?",
      answer: "Because we do not invent references. Instead, we show example handovers, Project Check excerpts and real working logic. Judge the system logic, not a fabricated logo wall."
    },
    {
      question: "Do you already have clients?",
      answer: "We only name clients when clear permission exists. Without permission, we show no logos, names or indirect hints. NovaLure uses example artefacts and demo systems instead of fabricated proof."
    },
    {
      question: "Why are there no client logos?",
      answer: "Because logos require explicit permission. No logo wall is better than an unclear logo wall."
    },
    {
      question: "Is NovaLure a marketing agency?",
      answer: "Not in the classic sense. Campaigns can be part of the system, but the goal is not advertising alone. The goal is a clean path from project presence through demand and follow-up to prepared handover."
    },
    {
      question: "Does NovaLure guarantee a certain number of leads?",
      answer: "No. A serious lead number depends on market, project, budget, offer, timing and sales execution. NovaLure does not sell fantasy numbers. It builds a system that improves enquiry quality, prioritisation and sales handover."
    },
    {
      question: "Why are there no public prices?",
      answer: "Scope, existing materials, project type, enquiry volume and ongoing effort vary considerably. We discuss the available budget together as the conversation continues."
    },
    {
      question: "What does a system like this cost?",
      answer: "NovaLure does not publish a fixed price list. The work depends on your project. As the conversation continues, we discuss the budget available for setup, ongoing support and any media spend."
    },
    {
      question: "What happens if lead quality is poor?",
      answer: "We review source, project presence, form, qualification, asset, market, budget and follow-up. There is no lead guarantee, but there is a clear improvement logic."
    },
    {
      question: "Do we need our own sales team?",
      answer: "Not necessarily. If a sales team already exists, NovaLure helps it sort fewer raw enquiries and speak faster with qualified opportunities. If there is no clear sales structure yet, NovaLure can help build the process, qualification, follow-up and handover operationally."
    },
    {
      question: "What do I need before starting?",
      answer: "A project or market area, target group, available assets, current lead process, decision owner, budget readiness and a clear internal contact."
    },
    {
      question: "Do you work alone or with a team?",
      answer: "NovaLure is led by its team lead. Franz leads diagnosis and system logic. Specialists or partners can be involved for landing pages, CRM, tracking, performance or content."
    },
    {
      question: "Why is NovaLure based in Ireland?",
      answer: "NovaLure is a company rooted in Ireland with an international focus. The Irish base provides a clear EU contractual foundation, while the team lead ensures operational proximity to English-speaking and DACH markets. Contract, data protection and tooling details are clarified before any mandate begins."
    },
    {
      question: "Is this clean for DACH clients legally and operationally?",
      answer: "NovaLure works in an EU context and uses structured processes. Contract, privacy and tool details are clarified before a mandate starts."
    },
    {
      question: "Why is a normal website not enough?",
      answer: "A website presents. A sales system carries the enquiry further: qualification, follow-up, handover and a visible next step."
    },
    {
      question: "Why are Meta or Google Ads not enough?",
      answer: "Ads create attention. Without project page, qualification, follow-up and handover, teams often get volume but no usable sales opportunity."
    },
    {
      question: "How is NovaLure different from real estate marketing agencies?",
      answer: "NovaLure does not start with campaign aesthetics or cheap clicks. It starts with qualified real estate conversations. The question is whether source, interest, timing, budget proximity and next step are visible before the first call."
    },
    {
      question: "When is NovaLure not the right partner?",
      answer: "When there is no project, no market area, no budget and no willingness to follow up in a structured way. NovaLure is not built for pure logo, image or reach campaigns without a sales goal."
    },
    {
      question: "What do I receive after the Project Check?",
      answer: "An assessment of the current project and lead path, identified weak points and a recommendation on whether setup plus ongoing improvement makes sense. The check gives clarity on the next step, but not a free full strategy."
    },
    {
      question: "When is setup not worth it?",
      answer: "When there is no project, market area, media or implementation budget, follow-up or clear goal."
    }
  ],
  es: []
};

const homeContent: Record<Locale, HomeContent> = {
  de: {
    key: "home",
    locale: "de",
    template: "home",
    eyebrow: "Projektvermarktung mit Vertriebsstruktur",
    title: relaunchCopy.de.heroH1,
    seoTitle: "NovaLure | Projektvermarktung mit Vertriebsstruktur",
    description: relaunchCopy.de.heroSub,
    metaDescription:
      "NovaLure verbindet Projektvermarktung, Nachfassen und systemgestützte Lead-Wege für Immobilienvertrieb: qualifizierte Gespräche statt Rohkontakte.",
    primaryCta: { label: "Projekt-Check anfragen", target: "contact", anchor: "book-audit" },
    secondaryCta: { label: "Playbook herunterladen", target: "playbooks", variant: "subtle" },
    heroBullets: [
      "Weniger Zeit mit unqualifizierten Anfragen",
      "Mehr Kontext vor dem ersten Gespräch",
      "Klare Priorisierung im System",
      "Für Bauträger, Projektvertriebe und Makler"
    ],
    audience: {
      title: "Für Immobilienunternehmen, die aus Anfragen schneller qualifizierte Gespräche machen wollen.",
      cards: [
        {
          title: "Für Bauträger und Projektvertriebe",
          body: "Wenn ein Projekt verkauft werden muss, reichen Klicks nicht. Ihr Vertrieb braucht Käufer, die zum Projekt, Budget und Timing passen.",
          hrefKey: "developers",
          points: ["Projektweg nach Einheitentyp und Zielgruppe", "Käuferfragen zu Budget, Timing und Nutzung", "Vorbereitete Übergabe mit nächstem Schritt"]
        },
        {
          title: "Für Makler und Maklerteams",
          body: "Wenn Eigentümer- und Käuferanfragen unsortiert im Postfach landen, verliert Ihr Team Zeit. NovaLure trennt Neugier von echter Verkaufs- oder Kaufabsicht.",
          hrefKey: "agents",
          points: ["Verkäuferanfragen mit klarer Reife", "Käuferwege mit Suchprofil-Logik", "Follow-up und Übergabekontext statt Portalabhängigkeit"]
        }
      ]
    },
    problem: {
      title: "Viele Immobilienunternehmen haben kein Lead-Problem. Sie haben ein Sortierproblem.",
      body:
        "Anfragen kommen rein, aber Vertriebsteams wissen zu spät, wer wirklich passt. Jede unqualifizierte Anfrage kostet Vertriebszeit. NovaLure baut die Struktur, die aus Klicks qualifizierte Gespräche macht.",
      points: [
        { title: "Rohleads kosten Zeit", body: "Wenn Ihr Team erst im Telefonat merkt, dass Budget, Timing oder Motivation nicht passen, ist der Fehler schon vorher passiert." },
        { title: "CPL ist nicht Pipeline", body: "Mehr Leads lösen das Problem nicht, wenn die falschen Anfragen zuerst im Vertrieb landen." },
        { title: "Portalabhängigkeit bleibt riskant", body: "Portale schaffen Reichweite, aber keine eigene Anfrage-Logik, vorbereitete Übergabe oder Follow-up-Disziplin." }
      ]
    },
    system: {
      title: "Die NovaLure Struktur verbindet Auftritt, Anfrage und qualifiziertes Gespräch.",
      body: "Sie verbindet Landingpage, Fragen zur Kauf- oder Verkaufsabsicht, vorbereitete Übergabe, Follow-up und Reporting. Ads können Teil davon sein, sind aber nicht das Produkt.",
      layers: [
        { label: "01", title: "Der Weg vom Klick zur Anfrage", body: "Zielgruppe, Projekt oder Marktgebiet und die wichtigsten Entscheidungsfragen werden vor Media-Budget geklärt." },
        { label: "02", title: "Vorqualifizierende Fragen", body: "Fragen erkennen echte Kauf- oder Verkaufsabsicht, bevor Ihr Team Zeit in ein Gespräch investiert." },
        { label: "03", title: "Vorbereitete Übergabe", body: "Quelle, Motivation, Timing, Budgetnähe und nächster Schritt werden sichtbar statt nur Name und Telefonnummer." },
        { label: "04", title: "Aufbau plus laufende Optimierung", body: "Leadqualität wird anhand von Gesprächen, Feedback und Reporting verbessert, nicht nur anhand von Klicks." }
      ]
    },
    modules: {
      title: "Was NovaLure konkret liefert",
      items: [
        { title: "Qualifizieren", audience: "Kernblock", body: "Wir stellen die Fragen, die echte Kauf- oder Verkaufsabsicht sichtbar machen." },
        { title: "Übergeben", audience: "Kernblock", body: "Ihr Team bekommt nicht nur Kontaktdaten, sondern Quelle, Motivation, Timing, Budgetnähe und nächsten Schritt." },
        { title: "Priorisieren", audience: "Kernblock", body: "Anfragen werden nach Fit, Timing und Budgetnähe sortiert, damit Vertrieb zuerst die richtigen Gespräche führt." },
        { title: "Optimieren", audience: "Kernblock", body: "Leadqualität wird laufend anhand von Feedback, Gesprächen und Reporting verbessert." }
      ]
    },
    playbookSection: {
      title: "Das Playbook bleibt der zweite Schritt, nicht der Hauptverkauf.",
      body: "Wenn Sie noch nicht bereit für einen Projekt-Check sind, zeigt das Playbook, wo Anfragen vor dem Vertrieb Kontext verlieren. Der direkte Weg bleibt der 30-Minuten-Check."
    },
    beforeAfter: {
      beforeTitle: "Vor NovaLure",
      afterTitle: "Nach dem aufgebauten Lead-Weg",
      before: ["Unklare Formularleads", "CPL statt Pipeline-Sicht", "Follow-up hängt an Einzelpersonen", "CRM ohne Kontext", "Vertrieb sortiert manuell"],
      after: ["Quelle, Segment und Timing sichtbar", "Priorisierte Verkaufschancen im System", "Follow-up je Segment", "Übergabenotiz vor dem ersten Call", "Verbesserung nach Leadqualität"]
    },
    process: {
      id: "prozess",
      title: "Erst Diagnose. Dann Aufbau. Danach laufende Optimierung.",
      body: "NovaLure verkauft kein Standardpaket. Der Scope entsteht aus Leadproblem, Marktgebiet, Projektlogik, Sales-Struktur und wirtschaftlicher Sinnhaftigkeit.",
      steps: ["Projekt-Check", "Engpass klären", "Scope definieren", "Lead-Weg bauen", "Übergabe einrichten", "Launch", "Leadqualität verbessern"]
    },
    team: {
      id: "team",
      title: "Gebaut aus Immobilienvertriebsperspektive, nicht aus Kampagnenperspektive.",
      body:
        "NovaLure wird durch die Teamleitung geführt. Der Fokus liegt auf einem einfachen Problem: Viele Immobilienanfragen erreichen den Vertrieb ohne ausreichenden Kontext. NovaLure baut Systeme, die Nachfrage, Qualifizierung, Übergabe und Follow-up zusammenführen, damit schneller klar wird, welche Gespräche wirklich Priorität haben.",
      pillars: [
        "Immobilienvertrieb steht vor Kampagnenlogik: Erst Gesprächsqualität, dann Media.",
        "Fokus auf qualifizierte Immobiliengespräche statt reiner Leadanzahl.",
        "Übergabekontext vor dem ersten Anruf: Quelle, Motivation, Timing, Budgetnähe und nächster Schritt.",
        "Check vor Angebot: Scope wird erst nach Diagnose definiert.",
        "Bestehende Sales-Teams werden gestärkt; fehlende Sales-Struktur kann operativ mit aufgebaut werden."
      ],
      founder: "Franz Romih – Teamleitung: Diagnose, Systemarchitektur und kommerzielle Priorisierung",
      workstyle:
        "NovaLure wird durch die Teamleitung geführt. Franz verantwortet Diagnose, Architektur und kommerzielle Logik. Umsetzungsteile wie Landingpage, Tracking, CRM-Setup, Kampagnen und Assets können je nach Scope mit spezialisierten Partnern umgesetzt werden. Entscheidend ist: Die Verantwortung für Systemlogik, Qualität und Handover bleibt zentral bei der Teamleitung.",
      ireland:
        "NovaLure ist ein in Irland verwurzeltes Unternehmen mit internationaler Ausrichtung und betreut Kunden in Irland, UK, der DACH-Region und darüber hinaus. Operativ zählen klare Ansprechpartner, saubere Vertragsgrundlage, DSGVO-konforme Tools, nachvollziehbare Kommunikation und definierte Deliverables."
    },
    faq: relaunchCopy.de.faq.map(({ q, a }) => ({ question: q, answer: a })),
    finalCtaTitle: "Lassen Sie prüfen, wo Ihr Lead-Weg Vertriebszeit verliert."
  },
  en: {
    key: "home",
    locale: "en",
    template: "home",
    eyebrow: "Project marketing with sales structure",
    title: relaunchCopy.en.heroH1,
    seoTitle: "NovaLure | Project marketing with sales structure",
    description: relaunchCopy.en.heroSub,
    metaDescription:
      "NovaLure connects project marketing, follow-up and system-supported lead paths for real estate sales: qualified conversations instead of raw contacts.",
    primaryCta: { label: "Request Project Check", target: "contact", anchor: "book-audit" },
    secondaryCta: { label: "Download playbook", target: "playbooks", variant: "subtle" },
    heroBullets: [
      "Less time wasted on unqualified enquiries",
      "More context before the first call",
      "Clear system prioritisation",
      "Built for developers, project sales teams and agents"
    ],
    audience: {
      title: "For real estate companies that need enquiries to become qualified conversations faster.",
      cards: [
        {
          title: "For developers and project sales teams",
          body: "When a project needs to sell, clicks are not enough. Sales needs buyers who match the project, budget and timing.",
          hrefKey: "developers",
          points: ["Project funnel by unit type and target group", "Buyer questions for budget, timing and use case", "Prepared handover with next step"]
        },
        {
          title: "For agents and broker teams",
          body: "When seller and buyer enquiries land in an inbox without priority, your team loses time. NovaLure separates curiosity from real selling or buying intent.",
          hrefKey: "agents",
          points: ["Seller enquiries with clear readiness", "Buyer paths with search-profile logic", "Follow-up and handover context beyond portals"]
        }
      ]
    },
    problem: {
      title: "Most real estate companies do not have a lead problem. They have a sorting problem.",
      body:
        "Enquiries come in, but sales teams see too late who is actually worth their time. Every unqualified enquiry costs sales time. NovaLure builds the structure that turns clicks into qualified conversations.",
      points: [
        { title: "Raw leads waste time", body: "If your team only finds out during the call that budget, timing or motivation do not fit, the mistake happened earlier." },
        { title: "CPL is not pipeline", body: "More leads do not solve the problem if the wrong enquiries reach sales first." },
        { title: "Portal dependency stays risky", body: "Portals create reach, but not your own funnel logic, prepared handover or follow-up discipline." }
      ]
    },
    system: {
      title: "The NovaLure structure connects presence, enquiry and qualified conversation.",
      body: "It connects landing page, qualification questions, prepared handover, follow-up and reporting. Ads can be part of it, but they are not the product.",
      layers: [
        { label: "01", title: "Path from click to enquiry", body: "Target group, project or market area and the key decision questions are defined before media spend." },
        { label: "02", title: "Pre-qualification questions", body: "Questions identify real buying or selling intent before your team invests time in a conversation." },
        { label: "03", title: "Prepared handover", body: "Source, interest, timing, budget proximity and next step become visible instead of just name and phone number." },
        { label: "04", title: "Build plus ongoing optimisation", body: "Lead quality improves through sales feedback, reporting and conversation quality, not clicks alone." }
      ]
    },
    modules: {
      title: "What NovaLure actually delivers",
      items: [
        { title: "Qualify", audience: "Core block", body: "We ask the questions that make real buyer or seller intent visible." },
        { title: "Handover", audience: "Core block", body: "Your team receives more than contact data: source, motivation, timing, budget proximity and next step." },
        { title: "Prioritise", audience: "Core block", body: "Enquiries are sorted by fit, timing and budget proximity so sales starts with the right conversations." },
        { title: "Optimise", audience: "Core block", body: "Lead quality improves continuously through feedback, conversations and reporting." }
      ]
    },
    playbookSection: {
      title: "The playbook is the second step, not the main sale.",
      body: "If you are not ready for a Project Check yet, the playbook shows where enquiries lose context before sales. The direct path remains the 30-minute check."
    },
    beforeAfter: {
      beforeTitle: "Before NovaLure",
      afterTitle: "After the lead path is built",
      before: ["Unclear form leads", "CPL instead of pipeline visibility", "Follow-up depends on individuals", "No handover context", "Sales teams sort leads manually"],
      after: ["Source, segment and timing visible", "Prioritised opportunities in the system", "Segmented follow-up", "Handover note before the first call", "Improvement by lead quality"]
    },
    process: {
      id: "process",
      title: "First diagnosis. Then build. Then ongoing optimisation.",
      body: "NovaLure does not sell a standard package. Scope follows lead problem, market area, project logic, sales structure and commercial fit.",
      steps: ["Project Check", "Clarify bottleneck", "Define scope", "Build lead path", "Set handover", "Launch", "Improve lead quality"]
    },
    team: {
      id: "team",
      title: "Built from a real estate sales perspective, not a campaign perspective.",
      body:
        "NovaLure is led by its team lead. The focus is on a simple problem: many real estate enquiries reach sales without sufficient context. NovaLure builds systems that combine demand, qualification, handover and follow-up, so it becomes clear faster which conversations deserve priority.",
      pillars: [
        "Real estate sales before campaign logic: conversation quality first, media second.",
        "Focus on qualified real estate conversations instead of raw lead count.",
        "Handover context before the first call: source, motivation, timing, budget proximity and next step.",
        "Check before proposal: scope is defined only after diagnosis.",
        "Existing sales teams get stronger; missing sales structure can be built operationally."
      ],
      founder: "Franz Romih – Team Lead: diagnosis, systems architecture and commercial prioritisation",
      workstyle:
        "NovaLure is led by its team lead. Franz oversees diagnosis, architecture and commercial logic. Implementation areas such as landing page, tracking, CRM setup, campaigns and assets are delivered with specialist partners depending on scope. What matters: responsibility for systems logic, quality and handover remains centrally with the team lead.",
      ireland:
        "NovaLure is a company rooted in Ireland with an international focus, serving clients in Ireland, the UK, the DACH region and beyond. What counts operationally: clear points of contact, sound contractual basis, GDPR-compliant tools, transparent communication and defined deliverables."
    },
    faq: relaunchCopy.en.faq.map(({ q, a }) => ({ question: q, answer: a })),
    finalCtaTitle: "Find out where your lead path is wasting sales time."
  },
  es: pagesEs.home as HomeContent
};

export const pages: Record<Locale, Record<PageKey, PageContent | HomeContent>> = {
  de: {
    home: homeContent.de,
    developers: {
      key: "developers",
      locale: "de",
      template: "audience",
      eyebrow: "Für Bauträger und Projektvertriebe",
      title: "Vorqualifizierte Käufer für Ihr Neubauprojekt.",
      seoTitle: "Projektvermarktung für qualifizierte Käufergespräche | NovaLure",
      description:
        "Wir übernehmen Projektauftritt, Werbung und Interessentenbetreuung. Ihr Team erhält vorqualifizierte Käufer mit konkretem Besichtigungswunsch und übernimmt die Besichtigung vor Ort.",
      primaryCta: { label: "Projekt-Check anfragen", target: "contact", anchor: "book-audit" },
      secondaryCta: { label: "Bauträger-Playbook herunterladen", target: "playbooks" },
      heroBullets: [
        "Storytelling, Visualisierung und Exposé aus einer Logik",
        "Kampagne, Formular und Nachfassen mit Qualifizierung",
        "Übergabe mit Quelle, Interesse, Timing und nächstem Schritt"
      ],
      sections: [
        {
          title: "Warum Projektvermarktung mehr braucht als gute Bilder",
          body: "Visualisierung und Exposé schaffen Aufmerksamkeit. Entscheidend ist aber, ob der Weg danach klar weiterführt: zur passenden Anfrage, zur Qualifizierung und zu einem nächsten Schritt im Vertrieb.",
          items: [
            "Projektseite und Exposé setzen die Erwartung, bevor ein Interessent anfragt.",
            "Formular und Nachfassen klären Interesse, Timing und Budgetnähe.",
            "Der Vertrieb sieht nicht nur Kontaktdaten, sondern den Kontext zur Anfrage.",
            "Interessenten werden nach Projektfit und Gesprächsreife eingeordnet.",
            "Kampagnen werden nach Gesprächsqualität betrachtet, nicht nur nach Kontaktmenge."
          ]
        },
        {
          title: "Was bei Ihrem Vertrieb ankommen sollte",
          body: "Ein vorbereiteter Projektlead zeigt Projektbezug, Lage- oder Einheitentyp, Eigennutzung oder Investment, Timing, Budgetnähe, grobe Finanzierung, Quelle und den nächsten sinnvollen Schritt."
        },
        {
          title: "Was NovaLure für Bauträger konkret aufsetzt",
          body: "NovaLure erstellt Projektstory, Visualisierung, Exposé-Logik, Landingpage oder Projektweg, Kampagne, Qualifizierungsfragen, Nachfassen, Übergabe, Priorisierung und Reporting."
        },
        {
          title: "Wann ein Projekt-Check sinnvoll ist",
          body: "Sinnvoll ist der Check bei Neubauprojekten, Investmentprojekten, Projektvertrieben und Entwicklern mit Launch-, Vermarktungs- oder Abverkaufsdruck.",
          items: ["Nicht geeignet: kein konkretes Projekt", "Nicht geeignet: kein Budget oder keine Entscheidungskompetenz", "Nicht geeignet: Lead-Garantie-Erwartung", "Nicht geeignet: reine Branding-Kampagne ohne Vertriebsziel"]
        }
      ],
      faq: hardFaq.de
    },
    agents: {
      key: "agents",
      locale: "de",
      template: "audience",
      eyebrow: "Für Maklerteams",
      title: "Eigentümer- und Käuferanfragen sauber weiterführen.",
      seoTitle: "Qualifizierte Eigentümer- und Käuferanfragen für Makler | NovaLure",
      description:
        "NovaLure verbindet lokale Positionierung, Kampagnen, Formulare, Nachfassen und systemgestützte Übergabe, damit Ihr Team echte Chancen von bloßer Recherche trennt.",
      primaryCta: { label: "Projekt-Check anfragen", target: "contact", anchor: "book-audit" },
      secondaryCta: { label: "Makler-Playbook herunterladen", target: "playbooks" },
      heroBullets: [
        "Lokale Nachfrage mit klarer Gesprächslogik",
        "Verkäufer- und Käuferabsicht sauber trennen",
        "Nachfassen und Übergabe mit sichtbarem nächstem Schritt"
      ],
      sections: [
        {
          title: "Warum viele Makler-Anfragen nicht sofort gesprächsreif sind",
          body: "Bewertungsanfragen, Käuferkontakte und Portal-Leads können wertvoll sein. Sie brauchen aber eine klare Trennung zwischen echter Verkaufsabsicht, Käuferreife und bloßer Recherche.",
          items: [
            "Verkäufer-Leads ohne echte Verkaufsabsicht.",
            "Käufer-Leads ohne Budget- oder Suchprofil.",
            "Website-Anfragen landen ohne Priorität oder nächsten Schritt im Postfach.",
            "Portalabhängigkeit bleibt ungebrochen.",
            "Follow-up hängt an Einzelpersonen statt System."
          ]
        },
        {
          title: "Verkäufer-Leads und Käufer-Leads sauber trennen",
          body: "Verkäufer brauchen Felder zu Immobilientyp, Lage, Verkaufszeitpunkt, Motivation und Bewertungserwartung. Käufer brauchen Suchgebiet, Objektart, Budgetnähe, Finanzierung, Timing und Must-haves."
        },
        {
          title: "Was ein vorbereiteter Maklerlead enthalten sollte",
          body: "Ein Maklerlead sollte Quelle, Segment, Timing, Budgetnähe, Gesprächsnotiz und nächsten Schritt so übergeben, dass Nachfassen sofort möglich ist."
        },
        {
          title: "Wann ein Makler-System einen Check braucht",
          body: "Ein Check lohnt sich, wenn lokale Spezialisierung, Nachfass-Bereitschaft und Budget für Aufbau plus laufende Verbesserung vorhanden sind.",
          items: ["Nicht geeignet: keine lokale Spezialisierung", "Nicht geeignet: keine Bereitschaft zu strukturiertem Follow-up", "Nicht geeignet: reine Leadzahl-Erwartung", "Nicht geeignet: kein Budget für Aufbau und Optimierung"]
        }
      ],
      faq: hardFaq.de
    },
    playbooks: {
      key: "playbooks",
      locale: "de",
      template: "playbooks",
      eyebrow: "Playbook",
      title: "Drei kostenlose Playbooks mit nutzbaren Arbeitsvorlagen.",
      seoTitle: "Kostenlose Immobilien-Playbooks mit Vorlagen | NovaLure",
      description:
        "Projekt-Nachfrage, Eigene Nachfrage und Internationale Käufer: drei kostenlose Field Guides mit ausfüllbaren Vorlagen, Mustern und 7-Tage-Schritten.",
      primaryCta: { label: labels.de.playbook, target: "playbooks", anchor: "playbook-download" },
      secondaryCta: { label: labels.de.audit, target: "contact", anchor: "book-audit" },
      heroBullets: [
        "Lücken erkennen, ohne die ganze Maschine offenzulegen",
        "Mini-Scorecard für Projekt- und Lead-Reife",
        "Klarer Übergang zum 30-Minuten-Check"
      ],
      faq: hardFaq.de
    },
    contact: {
      key: "contact",
      locale: "de",
      template: "contact",
      eyebrow: "Projekt-Check",
      title: "Projekt-Check: Prüfen Sie den Weg vom Auftritt bis zum Gespräch.",
      seoTitle: "Projekt-Check für Immobilienvertrieb | NovaLure",
      description:
        "In 30 Minuten prüfen wir Projektauftritt, Kampagne, Formular, Qualifizierung, Nachfassen, Übergabe und Reporting. Danach wissen Sie, ob der Aufbau eines sauberen Lead-Wegs sinnvoll ist.",
      primaryCta: { label: "Projekt-Check anfragen", target: "contact", anchor: "book-audit" },
      secondaryCta: { label: labels.de.playbook, target: "playbooks" },
      heroBullets: ["Projektweg einschätzen", "Schwachstellen identifizieren", "Nächsten Schritt klären"],
      faq: hardFaq.de
    },
    handover: {
      key: "handover",
      locale: "de",
      template: "handover",
      eyebrow: "Systembeispiel",
      title: "Was beim Vertrieb ankommt, wenn eine Anfrage vorbereitet ist.",
      seoTitle: "Systembeispiel für qualifizierte Immobilien-Leads | NovaLure",
      description:
        "Eine Anfrage wird erst dann wertvoll, wenn Ihr Team Quelle, Interesse, Timing, Budgetnähe, Zuständigkeit und nächsten Schritt sieht.",
      primaryCta: { label: labels.de.handover, target: "home", anchor: "proof" },
      secondaryCta: { label: labels.de.audit, target: "contact", anchor: "book-audit" },
      heroBullets: ["Quelle", "Interesse", "Timing", "Budgetnähe", "Nächster Schritt"],
      faq: hardFaq.de.slice(0, 8)
    },
    playbookThanks: thankYou("de", "playbookThanks"),
    auditThanks: thankYou("de", "auditThanks"),
    imprint: legal("de", "imprint"),
    privacy: legal("de", "privacy"),
    cookies: legal("de", "cookies"),
    eula: createEulaPage("de"),
    vercelIntegrationEula: createVercelIntegrationEulaPage("de")
  },
  en: {
    home: homeContent.en,
    developers: {
      key: "developers",
      locale: "en",
      template: "audience",
      eyebrow: "For developers and project sales teams",
      title: "Qualified buyers for your new development.",
      seoTitle: "Project Marketing for Qualified Buyer Conversations | NovaLure",
      description:
        "We handle your project launch, advertising and buyer follow-up. We hand over qualified prospects who have asked to view, and your team handles the viewing.",
      primaryCta: { label: "Request Project Check", target: "contact", anchor: "book-audit" },
      secondaryCta: { label: "Download developer playbook", target: "playbooks" },
      heroBullets: [
        "Storytelling, visualisation and sales brochure in one logic",
        "Campaign, form and follow-up with qualification",
        "Handover with source, interest, timing and next step"
      ],
      sections: [
        {
          title: "Why project marketing needs more than strong visuals",
          body: "Visuals and sales brochures create attention. What matters next is whether the path continues cleanly: to the right enquiry, qualification and a useful next step for sales.",
          items: ["Project page and sales brochure set the expectation before someone enquires.", "Form and follow-up clarify interest, timing and budget proximity.", "Sales receives context, not only contact details.", "Enquiries are sorted by project fit and conversation readiness.", "Campaigns are reviewed by conversation quality, not just contact volume."]
        },
        {
          title: "What should reach your sales team",
          body: "A prepared project lead shows project context, location or unit type, own-use or investment intent, timing, budget proximity, rough financing, source and the next sensible step."
        },
        {
          title: "What NovaLure sets up for developers",
          body: "NovaLure creates project story, visual logic, sales brochure logic, landing page or project path, campaign, qualification questions, follow-up, handover, prioritisation and reporting."
        },
        {
          title: "When a Project Check makes sense",
          body: "The check is suitable for new-build projects, investment projects, project sales teams and launches with real sales or go-to-market pressure.",
          items: ["Not a fit: no concrete project", "Not a fit: no budget or decision authority", "Not a fit: lead-guarantee expectation", "Not a fit: pure branding campaign without a sales goal"]
        }
      ],
      faq: hardFaq.en
    },
    agents: {
      key: "agents",
      locale: "en",
      template: "audience",
      eyebrow: "For real estate teams",
      title: "Seller and buyer enquiries followed through cleanly.",
      seoTitle: "Qualified Seller and Buyer Enquiries for Agents | NovaLure",
      description:
        "NovaLure connects local positioning, campaigns, forms, follow-up and system-supported handover so your team separates real opportunities from casual research.",
      primaryCta: { label: "Request Project Check", target: "contact", anchor: "book-audit" },
      secondaryCta: { label: "Download agent playbook", target: "playbooks" },
      heroBullets: ["Local demand with clear conversation logic", "Separate seller and buyer intent", "Follow-up and handover with a visible next step"],
      sections: [
        {
          title: "Why many agent enquiries are not conversation-ready",
          body: "Valuation requests, buyer contacts and portal leads can be valuable. They need a clear separation between real seller intent, buyer readiness and casual research.",
          items: ["Seller leads without real selling intent.", "Buyer leads without budget or search profile.", "Website enquiries land in the inbox without priority or next step.", "Portal dependency stays untouched.", "Follow-up depends on individuals instead of a system."]
        },
        {
          title: "Separate seller and buyer leads cleanly",
          body: "Seller leads need property type, location, selling timeline, motivation and valuation expectation. Buyer leads need search area, property type, budget proximity, financing, timing and must-haves."
        },
        {
          title: "What a prepared agent lead should contain",
          body: "An agent lead should hand over source, segment, timing, budget proximity, call note and next step so follow-up can start immediately."
        },
        {
          title: "When an agent system needs a check",
          body: "A check makes sense when local specialisation, follow-up discipline and budget for setup plus ongoing improvement exist.",
          items: ["Not a fit: no local specialisation", "Not a fit: no willingness for structured follow-up", "Not a fit: raw lead-volume expectation", "Not a fit: no budget for build and optimisation"]
        }
      ],
      faq: hardFaq.en
    },
    playbooks: {
      key: "playbooks",
      locale: "en",
      template: "playbooks",
      eyebrow: "Playbook",
      title: "Three free playbooks with practical real estate worksheets.",
      seoTitle: "Free real estate playbooks and worksheets | NovaLure",
      description:
        "Project Demand, Owned Demand and International Buyers: three free field guides with fillable worksheets, completed examples and seven-day actions.",
      primaryCta: { label: labels.en.playbook, target: "playbooks", anchor: "playbook-download" },
      secondaryCta: { label: labels.en.audit, target: "contact", anchor: "book-audit" },
      heroBullets: ["Spot the gaps without exposing the whole machine", "Mini scorecard for project and lead readiness", "Clear path to a 30-minute check"],
      faq: hardFaq.en
    },
    contact: {
      key: "contact",
      locale: "en",
      template: "contact",
      eyebrow: "Project Check",
      title: "Project Check: review the path from project presence to conversation.",
      seoTitle: "Project Check for Real Estate Sales | NovaLure",
      description:
        "In 30 minutes, we review project presence, campaign, form, qualification, follow-up, handover and reporting. After that, you know whether a clean lead path makes sense.",
      primaryCta: { label: "Request Project Check", target: "contact", anchor: "book-audit" },
      secondaryCta: { label: labels.en.playbook, target: "playbooks" },
      heroBullets: ["Assess the project path", "Identify weak points", "Clarify the next step"],
      faq: hardFaq.en
    },
    handover: {
      key: "handover",
      locale: "en",
      template: "handover",
      eyebrow: "System example",
      title: "What reaches sales when an enquiry is properly prepared.",
      seoTitle: "System Example for Qualified Real Estate Leads | NovaLure",
      description:
        "An enquiry becomes valuable when your team can see source, interest, timing, budget proximity, ownership and next step.",
      primaryCta: { label: labels.en.handover, target: "home", anchor: "proof" },
      secondaryCta: { label: labels.en.audit, target: "contact", anchor: "book-audit" },
      heroBullets: ["Source", "Interest", "Timing", "Budget proximity", "Next step"],
      faq: hardFaq.en.slice(0, 8)
    },
    playbookThanks: thankYou("en", "playbookThanks"),
    auditThanks: thankYou("en", "auditThanks"),
    imprint: legal("en", "imprint"),
    privacy: legal("en", "privacy"),
    cookies: legal("en", "cookies"),
    eula: createEulaPage("en"),
    vercelIntegrationEula: createVercelIntegrationEulaPage("en")
  },
  es: pagesEs
};

function thankYou(locale: Locale, key: "playbookThanks" | "auditThanks"): PageContent {
  const isPlaybook = key === "playbookThanks";
  const de = locale === "de";

  return {
    key,
    locale,
    template: "thank-you",
    eyebrow: isPlaybook ? (de ? "Playbook" : "Playbook") : (de ? "Projekt-Check" : "Project Check"),
    title: isPlaybook
      ? de ? "Ihr Playbook ist unterwegs." : "Your playbook is on its way."
      : de ? "Ihre Projekt-Check-Anfrage ist eingegangen." : "Your Project Check request has been received.",
    seoTitle: isPlaybook
      ? de ? "Playbook angefordert | NovaLure" : "Playbook requested | NovaLure"
      : de ? "Projekt-Check-Anfrage eingegangen | NovaLure" : "Project Check request received | NovaLure",
    description: isPlaybook
      ? de
        ? "Lesen Sie zuerst die Abschnitte zu Übergabe und Intent-Filter. Wenn Sie ein konkretes Projekt, Marktgebiet oder Leadproblem haben, können Sie direkt einen Projekt-Check anfragen."
        : "Read the handover and intent-filter sections first. If you have a concrete project, market area or lead-quality problem, you can request a Project Check."
      : de
        ? "Wir prüfen Ihre Angaben. Der Check ist eine Diagnose, kein kostenloses Gutachten. Bitte bereiten Sie Projekt, Leadquellen, Leadmanagement und größten Vertriebsengpass vor."
        : "We will review your details. The check is a diagnosis, not a free consulting report. Please prepare your project, lead sources, lead-management process and biggest sales bottleneck.",
    primaryCta: isPlaybook
      ? { label: de ? "Projekt-Check anfragen" : "Request Project Check", target: "contact", anchor: "book-audit" }
      : { label: de ? "Beispiel-Handover ansehen" : "View example handover", target: "home", anchor: "proof" },
    secondaryCta: isPlaybook
      ? { label: de ? "Beispiel-Handover ansehen" : "View example handover", target: "home", anchor: "proof" }
      : { label: de ? "Playbook herunterladen" : "Download playbook", target: "playbooks" },
    heroBullets: isPlaybook
      ? de
        ? ["Wo verliert Ihr Vertrieb aktuell Zeit?", "Welche Leadquellen liefern zu wenig Kontext?", "Ist Budget für Aufbau und laufende Verbesserung vorhanden?"]
        : ["Where does sales currently lose time?", "Which lead sources work but lack context?", "Is budget for setup and ongoing improvement available?"]
      : de
        ? ["aktuelles Projekt / Marktgebiet", "bestehende Leadquellen", "CRM oder Leadmanagement", "größter Engpass", "Budgetfähigkeit", "Entscheiderstatus"]
        : ["current project / market area", "existing lead sources", "CRM or lead management", "biggest bottleneck", "budget readiness", "decision status"],
    sections: isPlaybook
      ? [
          {
            title: de ? "3 Fragen vor dem Projekt-Check" : "3 questions before the Project Check",
            body: de ? "Wenn diese Fragen konkret beantwortbar sind, ist ein Projekt-Check sinnvoller als weitere allgemeine Marketingideen." : "If these questions can be answered concretely, a Project Check is more useful than more general marketing ideas.",
            items: de
              ? ["Wo verliert Ihr Vertrieb aktuell Zeit?", "Welche Leadquellen funktionieren, aber liefern zu wenig Kontext?", "Ist Budget für Aufbau und laufende Verbesserung grundsätzlich vorhanden?"]
              : ["Where does your sales team currently lose time?", "Which lead sources work but provide too little context?", "Is budget for setup and ongoing improvement basically available?"]
          }
        ]
      : [
          {
            title: de ? "Bitte vorbereiten" : "Please prepare",
            body: de ? "So wird aus der Anfrage eine klare Diagnose statt eines allgemeinen Erstgesprächs." : "This turns the request into a clear diagnosis instead of a generic first call.",
            items: de
              ? ["aktuelles Projekt / Marktgebiet", "bestehende Leadquellen", "CRM oder Leadmanagement", "aktuelle Landingpages / Kampagnen", "größter Engpass", "Budgetfähigkeit", "Entscheiderstatus"]
              : ["current project / market area", "existing lead sources", "CRM or lead management", "current landing pages / campaigns", "biggest bottleneck", "budget readiness", "decision status"]
          }
        ]
  };
}

function imprintSections(locale: Locale): PageSection[] {
  const de = locale === "de";

  if (de) {
    return [
      {
        title: "1. Anbieter und Website-Betreiber",
        body: "Website-Betreiber, Diensteanbieter und Verantwortlicher für die Unternehmensangaben dieser Website ist NovaLure CLG, eine company limited by guarantee nach irischem Recht.",
        items: [
          "Name und Rechtsform: NovaLure CLG.",
          "Eingetragen in Irland beim Companies Registration Office (CRO).",
          "Company registration number: 796735.",
          "Irische Umsatzsteuer-Identifikationsnummer (VAT): 451718HH.",
          "Registered office: 20 Harcourt Street, Dublin 2, D02 H364, Ireland.",
          "E-Mail: hello@novalure.eu.",
          "Telefon: +353 (0)89 269 5248.",
          "Website: www.novalure.eu."
        ]
      },
      {
        title: "2. Kontakt",
        body: "Für geschäftliche Anfragen, rechtliche Hinweise zur Website und sonstige Kommunikation erreichen Sie NovaLure über die folgenden Kontaktwege.",
        items: [
          "E-Mail: hello@novalure.eu.",
          "Telefon: +353 (0)89 269 5248.",
          "Postanschrift: NovaLure CLG, 20 Harcourt Street, Dublin 2, D02 H364, Ireland."
        ]
      },
      {
        title: "3. Registerangaben nach irischem Gesellschaftsrecht",
        body: "NovaLure CLG ist eine in Irland registrierte Gesellschaft. Nach irischem Gesellschaftsrecht müssen Name, Rechtsform, Registrierungsort, Registrierungsnummer und Registered Office auf einer leicht zugänglichen Website-Seite angegeben werden.",
        items: [
          "Register: Companies Registration Office, Ireland.",
          "Place of registration: Ireland.",
          "Registration number: 796735.",
          "Legal form: company limited by guarantee (CLG).",
          "Registered office: 20 Harcourt Street, Dublin 2, D02 H364, Ireland."
        ]
      },
      {
        title: "4. Tätigkeit von NovaLure: Projektvermarktung und Lead-Wege",
        body: "NovaLure verbindet Projektvermarktung, Lead-Qualifizierung, Nachfassen, vorbereitete Übergabe, Tracking, Reporting und laufende Verbesserung für den Immobilienvertrieb.",
        items: [
          "NovaLure arbeitet insbesondere mit Bauträgern, Immobilienentwicklern, Projektvertrieben, Maklerteams und weiteren B2B-Ansprechpartnern im Immobilienvertrieb.",
          "NovaLure ist kein klassischer Online-Shop und kein Immobilienportal, sondern ein B2B-Anbieter für Projektvermarktung, Lead-Wege und bessere Übergaben an den Vertrieb.",
          "Die Website richtet sich primär an geschäftliche Nutzer und Entscheidungsträger, nicht an Verbraucherangebote im klassischen Online-Shop-Sinn.",
          "Konkrete Leistungen, Umfang, Preise, Laufzeiten und Verantwortlichkeiten werden individuell im Angebot oder Vertrag geregelt."
        ]
      },
      {
        title: "5. Keine regulierte Makler-, Finanz- oder Rechtsdienstleistung",
        body: "NovaLure bietet über diese Website keine regulierte Immobilienvermittlung, Finanzberatung, Investmentberatung, Zahlungsdienstleistung, Treuhanddienstleistung, Rechtsberatung oder Steuerberatung an.",
        items: [
          "NovaLure hält keine Kundengelder, Investorengelder oder Treuhandgelder.",
          "NovaLure vermittelt keine Immobilienkäufe, keine Finanzprodukte und keine Investments.",
          "Inhalte auf dieser Website sind allgemeine geschäftliche Informationen und ersetzen keine rechtliche, steuerliche, finanzielle oder regulatorische Beratung."
        ]
      },
      {
        title: "6. Aufsicht, Berufsregeln und Genehmigungen",
        body: "Die auf dieser Website dargestellten Leistungen unterliegen nach der aktuellen Ausrichtung von NovaLure keiner besonderen berufsrechtlichen Zulassung, keinem regulierten Beruf und keiner branchenspezifischen Aufsichtsbehörde für Makler-, Finanz- oder Rechtsdienstleistungen.",
        items: [
          "NovaLure ist nicht als regulierter Immobilienmakler, Finanzdienstleister, Investmentdienstleister, Zahlungsdienstleister, Rechtsanwalt oder Steuerberater tätig.",
          "Falls ein zukünftiger Leistungsbereich eine Genehmigung, Aufsicht oder besondere Berufsregeln erfordert, werden die entsprechenden Angaben ergänzt, bevor dieser Leistungsbereich angeboten wird."
        ]
      },
      {
        title: "7. Umsatzsteuer und Preise",
        body: "Auf dieser Website werden derzeit keine verbindlichen öffentlichen Preise, Warenkorbpreise oder Online-Bestellpreise angeboten. Leistungen werden nach Diagnose, Umfang und Vertrag individuell angeboten.",
        items: [
          "Irische Umsatzsteuer-Identifikationsnummer (VAT): 451718HH.",
          "Soweit zukünftig öffentliche Preise dargestellt werden, werden diese klar und eindeutig angegeben, einschließlich anwendbarer Steuern oder sonstiger Kosten, soweit rechtlich erforderlich.",
          "Individuelle Angebote können zusätzliche Steuer-, Währungs-, Laufzeit- und Leistungsbedingungen enthalten."
        ]
      },
      {
        title: "8. Kommerzielle Kommunikation und Direktmarketing",
        body: "Kommerzielle Kommunikation von NovaLure soll als solche erkennbar sein. Nutzer können Marketing-Kommunikation über die vorgesehenen Consent-, Abmelde- oder Kontaktmöglichkeiten verwalten.",
        items: [
          "Bei Formularen mit freiwilliger Marketing-Einwilligung wird der Marketingwunsch getrennt vom Pflichtprozess abgefragt.",
          "Marketing-E-Mails sollen eine einfache Möglichkeit zur Abmeldung enthalten.",
          "Details zur Verarbeitung personenbezogener Daten und zu Cookie-/Tracking-Technologien stehen in den Datenschutzinformationen und der Cookie-Richtlinie."
        ]
      },
      {
        title: "9. Vertragsabschluss über elektronische Kommunikation",
        body: "Die Website selbst ist derzeit kein automatisierter Online-Shop. Anfragen über Formulare, Playbook-Downloads oder Terminbuchungen führen nicht automatisch zu einem Vertrag über kostenpflichtige Leistungen.",
        items: [
          "Ein Vertrag über NovaLure-Leistungen kommt erst zustande, wenn ein individuelles Angebot angenommen oder ein gesonderter Vertrag geschlossen wird.",
          "Vor einem kostenpflichtigen Mandat werden Leistungsumfang, Verantwortlichkeiten, Vergütung, Laufzeit und weitere Bedingungen individuell geklärt.",
          "Formular- und Terminbestätigungen dienen der Anfragebearbeitung und Vorbereitung, nicht automatisch dem Vertragsschluss."
        ]
      },
      {
        title: "10. Verantwortlichkeit für Website-Inhalte",
        body: "Verantwortlich für eigene Inhalte dieser Website ist NovaLure CLG. Die Inhalte werden mit Sorgfalt erstellt, dienen aber der allgemeinen Information über NovaLure und seine Leistungen.",
        items: [
          "NovaLure übernimmt keine Garantie für bestimmte Leadzahlen, Umsätze, Abschlüsse, Provisionen oder wirtschaftliche Ergebnisse.",
          "Fallbeispiele, Demo-Systeme, Handover-Beispiele und Playbooks können illustrative oder diagnostische Inhalte enthalten und sind nicht als Zusage eines konkreten Ergebnisses zu verstehen.",
          "NovaLure kann Website-Inhalte jederzeit ändern, ergänzen oder entfernen."
        ]
      },
      {
        title: "11. Externe Links und Drittanbieter",
        body: "Diese Website kann auf externe Websites, Tools, Kalender, Formulare, Plattformen oder Inhalte Dritter verlinken oder diese einbinden.",
        items: [
          "Für Inhalte, Verfügbarkeit, Sicherheit und Datenschutz externer Anbieter ist grundsätzlich der jeweilige Anbieter verantwortlich.",
          "Externe Links werden bei Einbindung geprüft, können sich aber nachträglich ändern.",
          "Wenn Sie externe Dienste nutzen, können zusätzliche Bedingungen und Datenschutzinformationen des jeweiligen Anbieters gelten."
        ]
      },
      {
        title: "12. Urheberrechte, Marken und Nutzung der Inhalte",
        body: "Texte, Grafiken, Layouts, Playbooks, Demo-Handover, Funnel-Strukturen, Marken, Logos und sonstige Inhalte dieser Website sind urheberrechtlich, markenrechtlich oder durch sonstige Rechte geschützt, soweit sie nicht ausdrücklich als fremde Inhalte gekennzeichnet sind.",
        items: [
          "Eine Nutzung, Vervielfältigung, Bearbeitung oder Weitergabe außerhalb gesetzlich erlaubter Fälle erfordert vorherige Zustimmung von NovaLure oder dem jeweiligen Rechteinhaber.",
          "Downloads und Playbooks dürfen nur für den vorgesehenen eigenen Informationszweck verwendet werden.",
          "Marken, Logos und Namen Dritter bleiben Eigentum der jeweiligen Rechteinhaber."
        ]
      },
      {
        title: "13. Datenschutz, Cookies und rechtliche Dokumente",
        body: "Datenschutz, Cookies und Tracking werden in gesonderten Dokumenten beschrieben. Diese sind über den Footer der Website erreichbar.",
        items: [
          "Datenschutzinformationen: /de/rechtliches/datenschutz.",
          "Cookie-Richtlinie: /de/rechtliches/cookies.",
          "Englischer Imprint: /en/legal/imprint."
        ]
      },
      {
        title: "14. Anwendbares Recht und Gerichtsstand",
        body: "Soweit rechtlich zulässig, unterliegen Nutzung der Website, geschäftliche Kommunikation und Vertragsbeziehungen mit NovaLure irischem Recht. Zwingende gesetzliche Rechte, insbesondere zwingende Verbraucher- oder Datenschutzrechte, bleiben unberührt.",
        items: [
          "Für B2B-Verträge kann ein individueller Gerichtsstand oder eine Streitbeilegungsregelung im jeweiligen Vertrag vereinbart werden.",
          "Für Datenschutzanliegen gelten die in den Datenschutzinformationen beschriebenen Kontakt- und Beschwerdemöglichkeiten."
        ]
      },
      {
        title: "15. Stand dieses Impressums",
        body: "Stand: Mai 2026. Dieses Impressum kann aktualisiert werden, wenn sich rechtliche, technische oder geschäftliche Angaben ändern."
      }
    ];
  }

  return [
    {
      title: "1. Provider and website operator",
      body: "The website operator, service provider and company-information owner for this website is NovaLure CLG, a company limited by guarantee incorporated under the laws of Ireland.",
      items: [
        "Name and legal form: NovaLure CLG.",
        "Registered in Ireland with the Companies Registration Office (CRO).",
        "Company registration number: 796735.",
        "Irish VAT number: 451718HH.",
        "Registered office: 20 Harcourt Street, Dublin 2, D02 H364, Ireland.",
        "Email: hello@novalure.eu.",
        "Phone: +353 (0)89 269 5248.",
        "Website: www.novalure.eu."
      ]
    },
    {
      title: "2. Contact",
      body: "For business enquiries, legal website notices and general communication, NovaLure can be contacted through the following channels.",
      items: [
        "Email: hello@novalure.eu.",
        "Phone: +353 (0)89 269 5248.",
        "Postal address: NovaLure CLG, 20 Harcourt Street, Dublin 2, D02 H364, Ireland."
      ]
    },
    {
      title: "3. Irish company disclosures",
      body: "NovaLure CLG is an Irish-registered company. Irish company law requires the company name, legal form, place of registration, registration number and registered office to be displayed in a prominent and easily accessible place on the website.",
      items: [
        "Register: Companies Registration Office, Ireland.",
        "Place of registration: Ireland.",
        "Registration number: 796735.",
        "Legal form: company limited by guarantee (CLG).",
        "Registered office: 20 Harcourt Street, Dublin 2, D02 H364, Ireland."
      ]
    },
    {
      title: "4. Business activity: project marketing and lead paths",
      body: "NovaLure connects project marketing, lead qualification, follow-up, prepared handover, tracking, reporting and ongoing improvement for real estate sales.",
      items: [
        "NovaLure works in particular with property developers, real estate developers, project sales teams, broker teams and other B2B contacts in real estate sales.",
        "NovaLure is not a conventional online shop or property portal; it is a B2B provider for project marketing, lead paths and better handovers to sales.",
        "The website is primarily directed at business users and decision-makers, not at consumer offers in the classic online-shop sense.",
        "Concrete services, scope, pricing, term and responsibilities are agreed individually in the relevant proposal or contract."
      ]
    },
    {
      title: "5. No regulated brokerage, finance or legal service",
      body: "Through this website, NovaLure does not provide regulated real estate brokerage, financial advice, investment advice, payment services, escrow services, legal advice or tax advice.",
      items: [
        "NovaLure does not hold client funds, investor funds or escrow funds.",
        "NovaLure does not broker property purchases, financial products or investments.",
        "Content on this website is general business information and does not replace legal, tax, financial or regulatory advice."
      ]
    },
    {
      title: "6. Supervision, professional rules and authorisations",
      body: "Based on NovaLure's current service scope, the services presented on this website are not subject to a specific professional authorisation scheme, a regulated profession or a sector-specific supervisory authority for brokerage, financial or legal services.",
      items: [
        "NovaLure does not operate as a regulated real estate agent, financial service provider, investment service provider, payment service provider, solicitor or tax adviser.",
        "If a future service area requires authorisation, supervision or specific professional rules, the relevant information will be added before that service area is offered."
      ]
    },
    {
      title: "7. VAT and pricing",
      body: "This website currently does not offer binding public prices, shopping-cart prices or online order prices. Services are proposed individually after diagnosis, scope and contract review.",
      items: [
        "Irish VAT number: 451718HH.",
        "If public prices are shown in the future, they will be stated clearly and unambiguously, including applicable taxes or other costs where legally required.",
        "Individual proposals may include additional tax, currency, term and scope conditions."
      ]
    },
    {
      title: "8. Commercial communication and direct marketing",
      body: "Commercial communication from NovaLure should be identifiable as such. Users can manage marketing communication through the relevant consent, unsubscribe or contact options.",
      items: [
        "Where forms include voluntary marketing consent, the marketing request is separated from the required processing step.",
        "Marketing emails should include an easy way to unsubscribe.",
        "Details on personal-data processing and cookie or tracking technologies are set out in the Privacy Policy and Cookie Policy."
      ]
    },
    {
      title: "9. Contracts by electronic communication",
      body: "The website itself is currently not an automated online shop. Form enquiries, playbook downloads or meeting bookings do not automatically create a contract for paid services.",
      items: [
        "A contract for NovaLure services is formed only when an individual proposal is accepted or a separate contract is concluded.",
        "Before a paid mandate, scope of work, responsibilities, fees, term and further conditions are clarified individually.",
        "Form and meeting confirmations are used for enquiry handling and preparation, not automatically for contract formation."
      ]
    },
    {
      title: "10. Responsibility for website content",
      body: "NovaLure CLG is responsible for its own website content. The content is prepared with care but is provided as general information about NovaLure and its services.",
      items: [
        "NovaLure does not guarantee specific lead volumes, revenues, sales, commissions or economic outcomes.",
        "Case examples, demo systems, handover examples and playbooks may contain illustrative or diagnostic content and are not a promise of a specific result.",
        "NovaLure may change, supplement or remove website content at any time."
      ]
    },
    {
      title: "11. External links and third-party services",
      body: "This website may link to or embed external websites, tools, calendars, forms, platforms or third-party content.",
      items: [
        "The relevant provider is generally responsible for the content, availability, security and privacy practices of external services.",
        "External links are reviewed when added, but third-party content can change afterwards.",
        "If you use external services, additional terms and privacy information from the relevant provider may apply."
      ]
    },
    {
      title: "12. Copyright, trademarks and use of content",
      body: "Texts, graphics, layouts, playbooks, demo handovers, funnel structures, trademarks, logos and other website content are protected by copyright, trademark or other rights unless expressly identified as third-party content.",
      items: [
        "Use, reproduction, adaptation or distribution outside legally permitted cases requires prior permission from NovaLure or the relevant rights holder.",
        "Downloads and playbooks may be used only for the intended internal information purpose.",
        "Third-party trademarks, logos and names remain the property of their respective rights holders."
      ]
    },
    {
      title: "13. Privacy, cookies and legal documents",
      body: "Privacy, cookies and tracking are described in separate documents available through the website footer.",
      items: [
        "Privacy Policy: /en/legal/privacy.",
        "Cookie Policy: /en/legal/cookies.",
        "German Impressum: /de/rechtliches/impressum."
      ]
    },
    {
      title: "14. Governing law and jurisdiction",
      body: "To the extent legally permitted, use of the website, business communication and contractual relationships with NovaLure are governed by Irish law. Mandatory statutory rights, including mandatory consumer or data protection rights, remain unaffected.",
      items: [
        "For B2B contracts, an individual jurisdiction or dispute-resolution clause may be agreed in the relevant contract.",
        "For privacy matters, the contact and complaint options described in the Privacy Policy apply."
      ]
    },
    {
      title: "15. Status of this Imprint",
      body: "Effective date: May 2026. This Imprint may be updated if legal, technical or business details change."
    }
  ];
}

function privacySections(locale: Locale): PageSection[] {
  const de = locale === "de";

  if (de) {
    return [
      {
        title: "1. Stand und Geltungsbereich",
        body: "Stand: Mai 2026. Diese Datenschutzinformationen erklären, wie NovaLure CLG personenbezogene Daten verarbeitet, wenn Sie novalure.eu besuchen, ein Playbook anfordern, ein Formular absenden, einen Projekt-Check anfragen, einen Termin buchen oder mit uns per E-Mail, Telefon oder anderen geschäftlichen Kanälen kommunizieren.",
        items: [
          "Diese Informationen gelten für Website-Besucher, Interessenten, Kunden, Geschäftspartner und Ansprechpartner in Unternehmen.",
          "Soweit wir für Kunden eigene Lead-Wege, CRM-Prozesse oder Kampagnen umsetzen, können zusätzlich projektbezogene Datenschutzvereinbarungen, Auftragsverarbeitungsverträge oder gemeinsame Verantwortlichkeitsregelungen gelten."
        ]
      },
      {
        title: "2. Verantwortlicher",
        body: "Verantwortlicher im Sinne der Datenschutz-Grundverordnung ist NovaLure CLG, 20 Harcourt Street, Dublin 2, D02 H364, Ireland, Registration number: 796735, Irish VAT number: 451718HH. Kontakt für Datenschutzanfragen: hello@novalure.eu.",
        items: [
          "NovaLure CLG ist in Irland ansässig. Maßgeblich sind insbesondere die DSGVO, der Irish Data Protection Act 2018 und die irischen ePrivacy-Regeln.",
          "Website: www.novalure.eu.",
          "Ein Datenschutzbeauftragter ist derzeit nicht bestellt. Datenschutzanfragen können direkt an hello@novalure.eu gesendet werden."
        ]
      },
      {
        title: "3. Welche Daten wir verarbeiten",
        body: "Je nach Nutzung der Website und Kommunikation verarbeiten wir unterschiedliche Kategorien personenbezogener Daten. Wir erheben nur Daten, die für den jeweiligen Zweck erforderlich oder freiwillig von Ihnen angegeben sind.",
        items: [
          "Kontakt- und Identifikationsdaten: Name, E-Mail-Adresse, Telefonnummer, Unternehmen, Rolle oder Position.",
          "Geschäfts- und Projektinformationen: Website, Marktgebiet, Zielgruppe, Projektart, Leadproblem, CRM-Reife, Leadvolumen, Budgetbereitschaft, Entscheidungsstatus und Angaben zu bestehenden Assets.",
          "Formular- und Playbookdaten: ausgewähltes Playbook, Einwilligungsstatus, Marketing-Einwilligung, Zeitstempel, Sprache, Seiten-URL, UTM-Parameter und technische Formularschutzsignale.",
          "Kommunikationsdaten: Inhalte aus Anfragen, E-Mails, Terminbuchungen, Gesprächsvorbereitung, Follow-up und Support.",
          "Technische Daten: IP-Adresse, Datum und Uhrzeit, Browser, Gerät, Betriebssystem, Referrer, aufgerufene Seiten, Cookie- und Consent-Informationen sowie Sicherheits- und Server-Logdaten.",
          "Analytics- und Marketingdaten: Seitenaufrufe, Klicks, Kampagnenquellen, Conversion-Ereignisse und Cookie-Kennungen nur, soweit die jeweilige Technologie aktiviert ist und eine erforderliche Einwilligung vorliegt."
        ]
      },
      {
        title: "4. Zwecke der Verarbeitung",
        body: "Wir verarbeiten personenbezogene Daten für klar bestimmte geschäftliche Zwecke rund um unsere Website, Lead-Wege und Kundenkommunikation.",
        items: [
          "Betrieb, Sicherheit, Fehleranalyse und technische Bereitstellung der Website.",
          "Bearbeitung von Kontakt-, Playbook-, Termin- und Projekt-Check-Anfragen.",
          "Zustellung angeforderter Inhalte, insbesondere Playbooks, Bestätigungs-E-Mails und vorbereitende Informationen.",
          "Vorbereitung, Durchführung und Nachbereitung von Beratung, Angeboten, Vertragsverhandlungen und Kundenmandaten.",
          "Pflege von CRM-Daten, Lead-Qualifizierung, Follow-up, Segmentierung und Priorisierung von geschäftlichen Anfragen.",
          "Messung von Website-Performance, Kampagnenerfolg und Funnel-Ereignissen, soweit dies einwilligungsbasiert oder rechtlich zulässig erfolgt.",
          "Erfüllung gesetzlicher, steuerlicher, buchhalterischer und regulatorischer Pflichten.",
          "Geltendmachung, Ausübung oder Verteidigung rechtlicher Ansprüche."
        ]
      },
      {
        title: "5. Rechtsgrundlagen",
        body: "Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 DSGVO. Welche Rechtsgrundlage gilt, hängt vom jeweiligen Zweck ab.",
        items: [
          "Art. 6 Abs. 1 lit. b DSGVO: vorvertragliche Maßnahmen und Vertragserfüllung, wenn Sie ein Angebot, einen Projekt-Check, einen Termin, ein Playbook oder eine Leistung anfragen.",
          "Art. 6 Abs. 1 lit. f DSGVO: berechtigte Interessen an B2B-Kommunikation, Website-Sicherheit, Betrugs- und Spamvermeidung, CRM-Verwaltung, interner Organisation, Direktkontakt zu geschäftlichen Ansprechpartnern und Rechtsverteidigung.",
          "Art. 6 Abs. 1 lit. a DSGVO: Einwilligung für optionale Cookies, Analytics, Marketing-Technologien, externe Medien, freiwillige Marketing-Kommunikation und vergleichbare zustimmungspflichtige Vorgänge.",
          "Art. 6 Abs. 1 lit. c DSGVO: rechtliche Pflichten, insbesondere steuerliche, buchhalterische, handelsrechtliche und aufsichtsrechtliche Aufbewahrungs- oder Mitwirkungspflichten."
        ]
      },
      {
        title: "6. Website, Hosting und Sicherheit",
        body: "Beim Aufruf der Website werden technisch notwendige Daten verarbeitet, um die Seite auszuliefern, Angriffe zu erkennen, Fehler zu analysieren und die Stabilität der Website sicherzustellen.",
        items: [
          "Die Website kann über Vercel und vergleichbare Infrastruktur- oder Hosting-Dienstleister bereitgestellt werden.",
          "Als Datenbankanbieter kann Neon mit PostgreSQL eingesetzt werden. Der für NovaLure vorgesehene Serverstandort ist Frankfurt am Main, Deutschland.",
          "Server-Logs können IP-Adresse, Zeitstempel, angeforderte URL, Referrer, User-Agent und technische Statusdaten enthalten.",
          "Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren, performanten und zuverlässigen Website-Betrieb."
        ]
      },
      {
        title: "7. Formulare, Playbooks und Projekt-Check",
        body: "Wenn Sie ein Formular absenden, verarbeiten wir die angegebenen Daten, um Ihre Anfrage zu prüfen, das gewünschte Playbook bereitzustellen, eine Projekt-Check-Anfrage vorzubereiten oder mit Ihnen geschäftlich Kontakt aufzunehmen.",
        items: [
          "Bei Anfragen über die neue Playbook-Seite verarbeiten wir E-Mail-Adresse, ausgewähltes Playbook, Sprache, optionalen Marketingwunsch, Zeitstempel und die geltende Datenschutzversion. Andere bestehende Formulare können zusätzlich Name, Unternehmen, Telefon, Seiten-URL und UTM-Parameter erfassen, soweit dort angegeben.",
          "Bei Projekt-Check- und Kontaktanfragen verarbeiten wir die Formularangaben zu Unternehmen, Website, Rolle, Projekt oder Marktgebiet, Leadproblem, CRM, Leadvolumen, Sales-Engpass, Assets, Timing, Budgetbereitschaft, Entscheidungsstatus und Nachricht.",
          "Soweit die Website- oder Formularlogik eine Datenbank nutzt, können entsprechende Anfragen, Einwilligungs- und Systemdaten in einer Neon PostgreSQL-Datenbank am Serverstandort Frankfurt verarbeitet werden.",
          "Für Formularschutz kann ein verstecktes Feld oder eine vergleichbare Spam-Prüfung genutzt werden.",
          "Pflichtfelder sind erforderlich, damit wir die Anfrage sinnvoll bearbeiten können. Freiwillige Angaben helfen bei Einordnung und Vorbereitung."
        ]
      },
      {
        title: "8. E-Mail, CRM und Terminbuchung",
        body: "Für die Bearbeitung von Anfragen, Playbook-Versand, Terminvorbereitung und Kundenkommunikation können wir professionelle Dienstleister und interne Systeme einsetzen.",
        items: [
          "Resend kann für transaktionale E-Mails wie Playbook-Zustellung, Eingangsbestätigungen und interne Benachrichtigungen eingesetzt werden.",
          "HubSpot kann für Formulare, CRM, Kontaktverwaltung, Meeting-Scheduler, Follow-up und Marketing-Einwilligungsverwaltung eingesetzt werden.",
          "Microsoft 365 und Microsoft Teams können für E-Mail, Kalender, interne Zusammenarbeit, Gesprächsvorbereitung und Kundentermine eingesetzt werden.",
          "Wenn Sie einen HubSpot-Meeting-Link oder eine eingebettete Terminbuchung nutzen, verarbeitet HubSpot die eingegebenen Buchungsdaten nach den dort geltenden technischen und vertraglichen Einstellungen."
        ]
      },
      {
        title: "9. Cookies, Consent, Analytics und Marketing",
        body: "Wir verwenden notwendige Technologien für den Website-Betrieb und optionale Technologien nur nach Maßgabe Ihrer Auswahl im Cookie-Banner oder einer anderen gültigen Rechtsgrundlage.",
        items: [
          "Notwendige Technologien sichern Grundfunktionen, Sicherheit, Formularübermittlung und das Speichern Ihrer Cookie-Auswahl im lokalen Browser-Speicher.",
          "Optionale Analytics- und Marketing-Technologien werden nur aktiviert, wenn eine erforderliche Einwilligung vorliegt.",
          "Je nach Konfiguration können Google Analytics 4, Google Tag Manager, Meta Pixel, LinkedIn Insight Tag, Hotjar und HubSpot Tracking Code eingesetzt werden.",
          "Sie können Ihre Cookie-Auswahl jederzeit über den Cookie-Button auf der Website ändern oder widerrufen. Der Widerruf wirkt für die Zukunft."
        ]
      },
      {
        title: "10. Direkte elektronische Marketing-Kommunikation",
        body: "Marketing-E-Mails, Newsletter oder vergleichbare elektronische Direktwerbung versenden wir grundsätzlich nur mit vorheriger Einwilligung oder, soweit anwendbar, auf Grundlage der eng begrenzten Bestandskunden-Ausnahme der irischen ePrivacy-Regeln.",
        items: [
          "Wenn Sie freiwillig Marketing-E-Mails anfordern, protokollieren wir Einwilligung, Zeitpunkt, Inhalt der Erklärung und Datenschutzversion.",
          "Jede Marketing-Nachricht soll eine einfache Möglichkeit zum Abmelden oder Widersprechen enthalten.",
          "Service-E-Mails zur Bearbeitung einer konkreten Anfrage, Playbook-Zustellung, Terminbestätigung oder Vertragskommunikation sind keine freiwillige Marketing-Kommunikation."
        ]
      },
      {
        title: "11. Empfänger und Dienstleister",
        body: "Wir verkaufen personenbezogene Daten nicht. Daten werden nur weitergegeben, wenn dies für die beschriebenen Zwecke erforderlich, gesetzlich vorgeschrieben oder von Ihnen veranlasst ist.",
        items: [
          "Mögliche Empfänger sind Hosting-, Infrastruktur-, E-Mail-, CRM-, Analytics-, Consent-, Kalender-, Kommunikations- und Security-Dienstleister.",
          "Je nach Konfiguration können insbesondere Vercel, Neon (PostgreSQL-Datenbank, Serverstandort Frankfurt), Sanity, Resend, HubSpot, Microsoft, Google, Meta, LinkedIn und Hotjar beteiligt sein.",
          "Außerdem können Steuerberater, Rechtsberater, Behörden, Gerichte oder sonstige professionelle Stellen Empfänger sein, soweit dies erforderlich oder gesetzlich vorgeschrieben ist.",
          "Auftragsverarbeiter werden, soweit erforderlich, über Verträge zur Auftragsverarbeitung und Vertraulichkeit eingebunden."
        ]
      },
      {
        title: "12. Drittlandübermittlungen",
        body: "NovaLure ist in Irland ansässig und arbeitet im EU-Kontext. Einige technische Dienstleister oder Unterauftragnehmer können personenbezogene Daten außerhalb der EU oder des EWR verarbeiten.",
        items: [
          "Bei Drittlandübermittlungen prüfen wir geeignete Übermittlungsmechanismen nach Kapitel V DSGVO.",
          "Für die Neon-Datenbank ist der vorgesehene Serverstandort Frankfurt am Main, Deutschland. Anbieter-, Support- oder Unterauftragnehmerstrukturen können zusätzlich vertragliche Schutzmaßnahmen erfordern.",
          "Mögliche Mechanismen sind Angemessenheitsbeschlüsse der Europäischen Kommission, Standardvertragsklauseln, zusätzliche Schutzmaßnahmen oder eine andere zulässige Grundlage nach Art. 44 bis 49 DSGVO.",
          "Bei US-Anbietern können je nach Anbieter und Dienst zusätzlich der EU-U.S. Data Privacy Framework-Status, Standardvertragsklauseln und technische Schutzmaßnahmen relevant sein."
        ]
      },
      {
        title: "13. Speicherdauer",
        body: "Wir speichern personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck erforderlich ist oder gesetzliche Aufbewahrungsfristen, Nachweisinteressen oder Rechtsansprüche dies rechtfertigen.",
        items: [
          "Website- und Sicherheitslogs werden grundsätzlich nur so lange gespeichert, wie es für Betrieb, Sicherheit und Fehleranalyse erforderlich ist.",
          "Anfragen und CRM-Daten werden so lange gespeichert, wie die Geschäftsbeziehung, Anfragebearbeitung, Nachverfolgung oder ein berechtigtes Dokumentationsinteresse besteht.",
          "Vertrags-, Rechnungs- und Buchhaltungsunterlagen werden nach den anwendbaren gesetzlichen Aufbewahrungsfristen gespeichert.",
          "Marketing-Einwilligungen und Widerrufe werden gespeichert, solange dies zum Nachweis der Einwilligung, zur Unterdrückung weiterer Zusendungen oder zur Erfüllung rechtlicher Pflichten erforderlich ist.",
          "Daten werden gelöscht oder anonymisiert, wenn der Zweck entfällt und keine gesetzlichen oder berechtigten Gründe für eine weitere Speicherung bestehen."
        ]
      },
      {
        title: "14. Ihre Rechte",
        body: "Sie haben nach der DSGVO die folgenden Rechte, soweit die gesetzlichen Voraussetzungen erfüllt sind. Zur Ausübung Ihrer Rechte genügt eine Nachricht an hello@novalure.eu.",
        items: [
          "Auskunft über die zu Ihrer Person verarbeiteten Daten.",
          "Berichtigung unrichtiger oder unvollständiger Daten.",
          "Löschung Ihrer Daten, soweit keine Aufbewahrungspflicht oder ein anderer vorrangiger Grund entgegensteht.",
          "Einschränkung der Verarbeitung.",
          "Datenübertragbarkeit, soweit die gesetzlichen Voraussetzungen erfüllt sind.",
          "Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen.",
          "Widerruf einer Einwilligung mit Wirkung für die Zukunft, ohne dass die Rechtmäßigkeit der Verarbeitung vor dem Widerruf berührt wird."
        ]
      },
      {
        title: "15. Beschwerderecht bei der Datenschutzaufsicht",
        body: "Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere in dem EU-Mitgliedstaat Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des mutmaßlichen Verstoßes. Da NovaLure CLG in Irland ansässig ist, ist die irische Data Protection Commission eine zuständige Aufsichtsbehörde.",
        items: [
          "Data Protection Commission, 6 Pembroke Row, Dublin 2, D02 X963, Ireland.",
          "Website: www.dataprotection.ie.",
          "Die irische Aufsicht empfiehlt in der Regel, das Anliegen zuerst direkt mit dem Unternehmen zu klären, bevor eine Beschwerde eingereicht wird."
        ]
      },
      {
        title: "16. Automatisierte Entscheidungen und Profiling",
        body: "Wir treffen keine ausschließlich automatisierten Entscheidungen mit rechtlicher Wirkung oder ähnlich erheblicher Beeinträchtigung im Sinne von Art. 22 DSGVO.",
        items: [
          "Formular-, CRM- und Trackingdaten können zur internen Einordnung, Segmentierung, Priorisierung und Verbesserung von Follow-up-Prozessen genutzt werden.",
          "Eine solche interne Qualifizierung ersetzt keine menschliche Prüfung einer Anfrage und führt nicht automatisch zu Vertragsabschluss, Ablehnung oder einem rechtlich relevanten Ergebnis."
        ]
      },
      {
        title: "17. Bereitstellung von Daten",
        body: "Sie sind grundsätzlich nicht verpflichtet, personenbezogene Daten bereitzustellen. Ohne bestimmte Angaben können wir jedoch eine Anfrage, Playbook-Zustellung, Terminbuchung, Angebotserstellung oder Vertragsdurchführung möglicherweise nicht bearbeiten.",
        items: [
          "Pflichtfelder in Formularen sind auf die Bearbeitung der jeweiligen Anfrage ausgerichtet.",
          "Optionale Angaben können ausgelassen werden, können aber die Einordnung und Vorbereitung verbessern."
        ]
      },
      {
        title: "18. Änderungen dieser Datenschutzinformationen",
        body: "Wir können diese Datenschutzinformationen aktualisieren, wenn sich rechtliche, technische oder geschäftliche Anforderungen ändern. Die jeweils aktuelle Fassung ist auf der Website verfügbar."
      }
    ];
  }

  return [
    {
      title: "1. Effective date and scope",
      body: "Effective date: May 2026. This Privacy Policy explains how NovaLure CLG processes personal data when you visit novalure.eu, request a playbook, submit a form, request a Project Check, book a meeting or communicate with us by email, phone or other business channels.",
      items: [
        "This policy applies to website visitors, prospects, clients, business partners and company contacts.",
        "Where we build lead paths, CRM processes or campaigns for clients, additional project-specific privacy terms, data processing agreements or joint-controller arrangements may apply."
      ]
    },
    {
      title: "2. Controller",
      body: "The controller is NovaLure CLG, 20 Harcourt Street, Dublin 2, D02 H364, Ireland, registration number: 796735, Irish VAT number: 451718HH. Privacy contact: hello@novalure.eu.",
      items: [
        "NovaLure CLG is established in Ireland. The GDPR, the Irish Data Protection Act 2018 and Irish ePrivacy rules are particularly relevant to our processing.",
        "Website: www.novalure.eu.",
        "We have not appointed a Data Protection Officer at this time. Privacy requests can be sent directly to hello@novalure.eu."
      ]
    },
    {
      title: "3. Personal data we process",
      body: "Depending on how you use the website and communicate with us, we process different categories of personal data. We collect only data that is necessary for the relevant purpose or voluntarily provided by you.",
      items: [
        "Contact and identification data: name, email address, phone number, company, role or position.",
        "Business and project data: website, market area, target group, project type, lead problem, CRM maturity, lead volume, budget readiness, decision status and information about existing assets.",
        "Form and playbook data: selected playbook, consent status, marketing consent, timestamp, language, page URL, UTM parameters and technical form-protection signals.",
        "Communication data: enquiry content, emails, meeting booking information, preparation notes, follow-up and support communication.",
        "Technical data: IP address, date and time, browser, device, operating system, referrer, visited pages, cookie and consent information, security data and server logs.",
        "Analytics and marketing data: page views, clicks, campaign sources, conversion events and cookie identifiers only where the relevant technology is active and any required consent has been given."
      ]
    },
    {
      title: "4. Purposes of processing",
      body: "We process personal data for clear business purposes connected with our website, lead paths and client communication.",
      items: [
        "Operating, securing, debugging and technically delivering the website.",
        "Handling contact, playbook, meeting and Project Check requests.",
        "Delivering requested content, including playbooks, confirmation emails and preparation information.",
        "Preparing, performing and following up on consulting, proposals, contract negotiations and client mandates.",
        "Maintaining CRM records, qualifying leads, following up, segmenting and prioritising business enquiries.",
        "Measuring website performance, campaign success and funnel events where this is consent-based or otherwise legally permitted.",
        "Complying with legal, tax, accounting and regulatory obligations.",
        "Establishing, exercising or defending legal claims."
      ]
    },
    {
      title: "5. Legal bases",
      body: "Processing is based on Article 6 GDPR. The applicable legal basis depends on the specific purpose.",
      items: [
        "Article 6(1)(b) GDPR: pre-contractual steps and contract performance where you request a proposal, Project Check, meeting, playbook or service.",
        "Article 6(1)(f) GDPR: legitimate interests in B2B communication, website security, fraud and spam prevention, CRM management, internal administration, direct contact with business representatives and legal defence.",
        "Article 6(1)(a) GDPR: consent for optional cookies, analytics, marketing technologies, external media, voluntary marketing communication and similar consent-based processing.",
        "Article 6(1)(c) GDPR: legal obligations, including tax, accounting, company-law, regulatory and record-keeping obligations."
      ]
    },
    {
      title: "6. Website, hosting and security",
      body: "When the website is accessed, technically necessary data is processed to deliver the site, detect attacks, analyse errors and maintain website stability.",
      items: [
        "The website may be delivered through Vercel and comparable infrastructure or hosting providers.",
        "Neon with PostgreSQL may be used as the database provider. The intended NovaLure server location is Frankfurt am Main, Germany.",
        "Server logs may contain IP address, timestamp, requested URL, referrer, user agent and technical status data.",
        "The legal basis is our legitimate interest in secure, performant and reliable website operation."
      ]
    },
    {
      title: "7. Forms, playbooks and Project Check",
      body: "When you submit a form, we process the data you provide to review your request, deliver the requested playbook, prepare a Project Check or contact you for business follow-up.",
      items: [
        "For requests on the new playbook page, we process email address, selected playbook, language, optional marketing choice, timestamp and the applicable privacy-policy version. Other existing forms may also collect name, company, phone, page URL and UTM parameters where provided.",
        "For Project Check and contact requests, we process form details about company, website, role, project or market area, lead problem, CRM, lead volume, sales bottleneck, assets, timing, budget readiness, decision status and message content.",
        "Where website or form logic uses a database, relevant enquiry, consent and system data may be processed in a Neon PostgreSQL database with server location in Frankfurt, Germany.",
        "For form protection, we may use a hidden field or comparable spam check.",
        "Mandatory fields are required so we can meaningfully handle the request. Voluntary information helps us assess and prepare the next step."
      ]
    },
    {
      title: "8. Email, CRM and meeting booking",
      body: "We may use professional service providers and internal systems to process enquiries, deliver playbooks, prepare meetings and manage client communication.",
      items: [
        "Resend may be used for transactional email such as playbook delivery, confirmations and internal notifications.",
        "HubSpot may be used for forms, CRM, contact management, meeting scheduling, follow-up and marketing-consent management.",
        "Microsoft 365 and Microsoft Teams may be used for email, calendar, internal collaboration, call preparation and client meetings.",
        "If you use a HubSpot meeting link or embedded booking widget, HubSpot processes the booking data entered according to the applicable technical and contractual settings."
      ]
    },
    {
      title: "9. Cookies, consent, analytics and marketing",
      body: "We use necessary technologies for website operation and optional technologies only according to your cookie-banner choices or another valid legal basis.",
      items: [
        "Necessary technologies support core functions, security, form delivery and storing your cookie choice in local browser storage.",
        "Optional analytics and marketing technologies are activated only where any required consent has been given.",
        "Depending on configuration, Google Analytics 4, Google Tag Manager, Meta Pixel, LinkedIn Insight Tag, Hotjar and HubSpot Tracking Code may be used.",
        "You can change or withdraw your cookie choice at any time through the cookie button on the website. Withdrawal applies for the future."
      ]
    },
    {
      title: "10. Direct electronic marketing",
      body: "We generally send marketing emails, newsletters or comparable electronic direct marketing only with prior consent or, where applicable, under the limited existing-customer exemption in Irish ePrivacy rules.",
      items: [
        "If you voluntarily request marketing emails, we record the consent, time, wording of the declaration and privacy-policy version.",
        "Each marketing message should include an easy way to unsubscribe or object.",
        "Service emails for a specific request, playbook delivery, meeting confirmation or contract communication are not voluntary marketing communication."
      ]
    },
    {
      title: "11. Recipients and service providers",
      body: "We do not sell personal data. Data is shared only where necessary for the purposes described, legally required or initiated by you.",
      items: [
        "Possible recipients include hosting, infrastructure, email, CRM, analytics, consent, calendar, communication and security providers.",
        "Depending on configuration, this may include Vercel, Neon (PostgreSQL database, server location Frankfurt), Sanity, Resend, HubSpot, Microsoft, Google, Meta, LinkedIn and Hotjar.",
        "Tax advisers, legal advisers, authorities, courts or other professional bodies may also receive data where necessary or legally required.",
        "Processors are engaged under data processing agreements and confidentiality terms where required."
      ]
    },
    {
      title: "12. International transfers",
      body: "NovaLure is established in Ireland and operates in an EU context. Some technical providers or subprocessors may process personal data outside the EU or EEA.",
      items: [
        "For third-country transfers, we assess appropriate transfer mechanisms under Chapter V GDPR.",
        "For the Neon database, the intended server location is Frankfurt am Main, Germany. Provider, support or subprocessor structures may still require contractual safeguards.",
        "Possible mechanisms include European Commission adequacy decisions, Standard Contractual Clauses, supplementary safeguards or another permitted basis under Articles 44 to 49 GDPR.",
        "For US providers, the EU-U.S. Data Privacy Framework status, Standard Contractual Clauses and technical safeguards may be relevant depending on the provider and service."
      ]
    },
    {
      title: "13. Retention",
      body: "We retain personal data only for as long as necessary for the relevant purpose or where statutory retention periods, evidence needs or legal claims justify continued storage.",
      items: [
        "Website and security logs are generally retained only as long as needed for operation, security and error analysis.",
        "Enquiries and CRM data are retained as long as needed for the business relationship, request handling, follow-up or a legitimate documentation interest.",
        "Contract, invoice and accounting records are retained in line with applicable statutory retention periods.",
        "Marketing consents and withdrawals are retained as long as needed to evidence consent, suppress further messages or comply with legal obligations.",
        "Data is deleted or anonymised when the purpose no longer applies and there are no legal or legitimate reasons for further retention."
      ]
    },
    {
      title: "14. Your rights",
      body: "Under the GDPR, you have the following rights where the legal requirements are met. To exercise your rights, contact hello@novalure.eu.",
      items: [
        "Access to personal data processed about you.",
        "Rectification of inaccurate or incomplete data.",
        "Erasure of your data where no retention obligation or overriding reason applies.",
        "Restriction of processing.",
        "Data portability where the legal requirements are met.",
        "Objection to processing based on legitimate interests.",
        "Withdrawal of consent with effect for the future, without affecting the lawfulness of processing before withdrawal."
      ]
    },
    {
      title: "15. Right to lodge a complaint",
      body: "You may lodge a complaint with a data protection supervisory authority, in particular in the EU Member State of your habitual residence, place of work or the alleged infringement. As NovaLure CLG is established in Ireland, the Irish Data Protection Commission is a competent supervisory authority.",
      items: [
        "Data Protection Commission, 6 Pembroke Row, Dublin 2, D02 X963, Ireland.",
        "Website: www.dataprotection.ie.",
        "The Irish authority generally expects you to raise the matter directly with the organisation first before submitting a complaint."
      ]
    },
    {
      title: "16. Automated decision-making and profiling",
      body: "We do not make solely automated decisions with legal or similarly significant effects within the meaning of Article 22 GDPR.",
      items: [
        "Form, CRM and tracking data may be used internally to assess, segment, prioritise and improve follow-up processes.",
        "This internal qualification does not replace human review of an enquiry and does not automatically produce a contract, rejection or legally relevant outcome."
      ]
    },
    {
      title: "17. Providing data",
      body: "You are generally not obliged to provide personal data. Without certain data, however, we may not be able to handle an enquiry, deliver a playbook, book a meeting, prepare a proposal or perform a contract.",
      items: [
        "Mandatory form fields are aligned with handling the relevant request.",
        "Optional information may be omitted, but it can improve assessment and preparation."
      ]
    },
    {
      title: "18. Changes to this Privacy Policy",
      body: "We may update this Privacy Policy where legal, technical or business requirements change. The current version is available on the website."
    }
  ];
}

function legal(locale: Locale, key: "imprint" | "privacy" | "cookies"): PageContent {
  const de = locale === "de";
  const titleMap = {
    imprint: de ? "Impressum" : "Imprint",
    privacy: de ? "Datenschutzinformationen" : "Privacy Policy",
    cookies: de ? "Cookie-Richtlinie" : "Cookie Policy"
  };
  const title = titleMap[key];

  const common = {
    key,
    locale,
    template: "legal" as const,
    eyebrow: de ? "Rechtliches" : "Legal",
    title,
    seoTitle: `${title} | NovaLure`,
    primaryCta: { label: de ? "Projekt-Check anfragen" : "Request Project Check", target: "contact" as PageKey, anchor: "book-audit" },
    secondaryCta: { label: de ? "Playbook herunterladen" : "Download playbook", target: "playbooks" as PageKey },
    heroBullets: [
      "NovaLure CLG",
      "20 Harcourt Street, Dublin 2, D02 H364, Ireland",
      "Registration number: 796735",
      de ? "Irische VAT-Nummer: 451718HH" : "Irish VAT number: 451718HH",
      "hello@novalure.eu"
    ]
  };

  if (key === "imprint") {
    return {
      ...common,
      description: de
        ? "Ausführliches Impressum und Anbieterkennzeichnung der NovaLure CLG nach irischem Gesellschaftsrecht und EU-E-Commerce-Vorgaben."
        : "Detailed imprint and provider information for NovaLure CLG under Irish company law and EU e-commerce disclosure rules.",
      sections: imprintSections(locale)
    };
  }

  if (key === "privacy") {
    return {
      ...common,
      description: de
        ? "Ausführliche Datenschutzinformationen zur Verarbeitung personenbezogener Daten durch NovaLure CLG nach irischem Datenschutzrecht, DSGVO und ePrivacy-Regeln."
        : "Detailed privacy information for personal data processed by NovaLure CLG under Irish data protection law, the GDPR and ePrivacy rules.",
      sections: privacySections(locale)
    };
  }

  return {
    ...common,
    description: de ? "Hinweise zu Cookies, Tracking und externen Diensten auf der NovaLure-Website." : "Information about cookies, tracking and external services on the NovaLure website.",
    sections: [
      {
        title: de ? "Anbieter dieser Website" : "Website provider",
        body: de
          ? "Anbieter dieser Website ist NovaLure CLG, 20 Harcourt Street, Dublin 2, D02 H364, Ireland, Registration number: 796735, Irish VAT number: 451718HH. Kontakt: hello@novalure.eu."
          : "The provider of this website is NovaLure CLG, 20 Harcourt Street, Dublin 2, D02 H364, Ireland, registration number: 796735, Irish VAT number: 451718HH. Contact: hello@novalure.eu."
      },
      {
        title: de ? "Cookie-Kategorien" : "Cookie categories",
        body: de
          ? "Notwendige Technologien sichern Grundfunktionen der Website. Analytics, Marketing und externe Medien werden nur dort aktiviert, wo rechtlich erforderlich und eine entsprechende Einwilligung vorliegt."
          : "Necessary technologies support core website functions. Analytics, marketing and external media are activated only where legally required consent has been given."
      },
      {
        title: de ? "Mögliche Anbieter" : "Possible providers",
        body: "Vercel, Sanity, Resend, Microsoft 365, Microsoft Teams, Google Analytics 4, Google Tag Manager, Meta Pixel, Hotjar and LinkedIn Insight Tag."
      },
      {
        title: de ? "Einwilligung ändern" : "Changing consent",
        body: de
          ? "Sie können Ihre Cookie-Einstellungen über den Cookie-Button auf der Website ändern oder widerrufen. Browser-Einstellungen bleiben davon unberührt."
          : "You can change or withdraw cookie choices through the cookie button on the website. Browser settings remain separate."
      }
    ]
  };
}

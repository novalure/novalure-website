import type { Locale } from "@/lib/i18n";

type ManagedServiceCopy = {
  navLabel: string;
  demoNote: string;
  systemPoint: string;
  caseSetup: string;
  noticeEyebrow: string;
  noticeTitle: string;
  noticeBody: string;
  noticeIntegration: string;
  footerNote: string;
  faq: {
    q: string;
    a: string;
  };
};

export const managedServiceCopy: Record<Locale, ManagedServiceCopy> = {
  de: {
    navLabel: "Systembeispiel ansehen",
    demoNote: "Von NovaLure betrieben · Demo ohne echte Kundendaten.",
    systemPoint:
      "NovaLure führt den Prozess operativ im System. Ihr Vertriebsteam oder Ihr Makler erhält qualifizierte Übergaben, klare nächste Schritte und vereinbarte Auswertungen – ohne das CRM selbst administrieren zu müssen.",
    caseSetup:
      "Lead-Pfad mit Qualifizierung, Follow-up und dokumentierter Übergabe an den internen Vertrieb oder den beauftragten Makler. Eine Übertragung in ein bestehendes Kunden-CRM wird je Mandat technisch und vertraglich vereinbart.",
    noticeEyebrow: "Zusammenarbeit",
    noticeTitle: "Wir machen das Marketing. Ihr Team übernimmt den Verkauf.",
    noticeBody:
      "Wir erstellen Visualisierungen und steuern die Kampagnen. Ihr Vertriebsteam oder Ihr Makler erhält die Kaufanfragen direkt, ohne das System selbst administrieren zu müssen. Ihr Team übernimmt Rückrufe, Besichtigungen und Verhandlungen.",
    noticeIntegration:
      "Eine Übertragung in ein bestehendes Kunden-CRM wird nur im jeweiligen Mandat technisch und vertraglich vereinbart.",
    footerNote:
      "NovaLure richtet den Lead-Prozess ein und führt ihn operativ. Ihr Vertriebsteam oder Ihr Makler erhält qualifizierte Übergaben und vereinbarte Auswertungen.",
    faq: {
      q: "Wie erhalten wir die Ergebnisse aus dem System?",
      a:
        "Der öffentlich angebotene Standard ist ein operativ geführter Service. NovaLure richtet das System für das Mandat ein, betreibt es und übergibt Ihrem Vertriebsteam oder Ihrem Makler qualifizierte Anfragen, Statusinformationen, nächste Schritte und vereinbarte Auswertungen. Ein eigener Login oder die eigenständige Administration des NovaLure-CRM ist derzeit kein Standardbestandteil. Eine Anbindung an ein vorhandenes Kunden-CRM wird bei Bedarf individuell vereinbart."
    }
  },
  en: {
    navLabel: "View system example",
    demoNote: "Operated by NovaLure · Demo with no real client data.",
    systemPoint:
      "NovaLure operates the process in the system on your behalf. Your sales team or estate agent receives qualified handovers, clear next steps and agreed reporting without having to administer the CRM.",
    caseSetup:
      "A lead path with qualification, follow-up and documented handover to the in-house sales team or appointed estate agent. Any transfer into an existing client CRM is agreed technically and contractually for the individual mandate.",
    noticeEyebrow: "How we work",
    noticeTitle: "We run the marketing. Your team handles the sale.",
    noticeBody:
      "We create the visuals and run your campaigns. Your sales team or estate agent receives buyer enquiries directly without having to administer the system. They handle follow-up calls, viewings and negotiations.",
    noticeIntegration:
      "Any transfer into an existing client CRM is agreed technically and contractually for the individual mandate.",
    footerNote:
      "NovaLure configures and operates the lead process. Your sales team or estate agent receives qualified handovers and agreed reporting.",
    faq: {
      q: "How do we receive the information from the system?",
      a:
        "The standard public offer is an operated service. NovaLure configures and runs the system for the mandate, then gives your sales team or estate agent qualified enquiries, status information, next steps and agreed reporting. A separate login or self-administration of the NovaLure CRM is not currently a standard component. Integration with an existing client CRM can be agreed individually where required."
    }
  },
  es: {
    navLabel: "Ver ejemplo del sistema",
    demoNote: "Operada por NovaLure · Demostración sin datos reales de clientes.",
    systemPoint:
      "NovaLure opera el proceso dentro del sistema por cuenta del cliente. Su equipo comercial o su agente inmobiliario recibe traspasos cualificados, próximos pasos claros e informes acordados sin tener que administrar el CRM.",
    caseSetup:
      "Recorrido con cualificación, seguimiento y traspaso documentado al equipo comercial interno o al agente inmobiliario designado. La transferencia a un CRM ya existente del cliente se acuerda técnica y contractualmente para cada encargo.",
    noticeEyebrow: "Cómo trabajamos",
    noticeTitle: "Nos ocupamos del marketing. Su equipo gestiona la venta.",
    noticeBody:
      "Creamos las imágenes y gestionamos las campañas. Su equipo comercial o su agente inmobiliario recibe las consultas directamente, sin tener que administrar el sistema. Se encarga de las llamadas, las visitas y las negociaciones.",
    noticeIntegration:
      "La transferencia a un CRM ya existente del cliente se acuerda técnica y contractualmente para cada encargo.",
    footerNote:
      "NovaLure configura y opera el proceso de captación. Su equipo comercial o su agente inmobiliario recibe traspasos cualificados e informes acordados.",
    faq: {
      q: "¿Cómo recibimos la información del sistema?",
      a:
        "La oferta estándar que se presenta públicamente es un servicio operado. NovaLure configura y gestiona el sistema para cada encargo y entrega a su equipo comercial o a su agente inmobiliario las solicitudes cualificadas, estados, próximos pasos e informes acordados. Un acceso independiente o la administración autónoma del CRM de NovaLure no forman parte actualmente del servicio estándar. Cuando sea necesario, la integración con un CRM ya existente del cliente se acuerda de forma individual."
    }
  }
};

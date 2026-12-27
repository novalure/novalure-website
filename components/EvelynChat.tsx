"use client";

import { ArrowUp, ArrowUpRight, BookOpen, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createEvelynChat } from "@/lib/evelyn-chat";
import { evelynAnswer, localEvelynReply, suggestedEdition } from "@/lib/evelyn-dialog";
import { getPath, type Locale } from "@/lib/i18n";
import styles from "./EvelynChat.module.css";

const copy = {
  de: {
    launch: "Chat mit Evelyn", role: "KI-Assistentin von NovaLure", close: "Chat schließen",
    intro: "Hallo, ich bin Evelyn. NovaLure vermarktet Neubauprojekte in der ganzen EU. Wie kann ich Ihnen helfen?",
    prompts: [
      "Was bringt mir NovaLure?",
      "Wie erhält mein Makler die Kaufanfragen?",
      "Wann fällt ein Erfolgshonorar an?"
    ],
    placeholder: "Ihre Frage an Evelyn", send: "Frage senden", pending: "Evelyn sucht eine Antwort …",
    notice: "Manches beantworte ich direkt im Browser. Sonst geht Ihre Nachricht einzeln ans CRM und ggf. an die KI. Bitte keine persönlichen Daten eingeben.",
    book: "Kostenloses Playbook anfordern",
    benefits: {
      general: "Mit Vorlagen den ersten Rückruf vorbereiten und Kaufanfragen nachverfolgen.",
      agent: "Zwei Vorlagen helfen Ihrem Maklerteam beim Projektstart und beim ersten Rückruf.",
      developer: "So finden Sie heraus, welche Anfrage und Kampagne zum Verkauf geführt haben.",
      international: "Planen Sie Rückruf und Besichtigung, bevor der Käufer anreist."
    },
    contact: "Kontakt", privacy: "Datenschutz", team: "NovaLure direkt fragen",
    failure: "Ich kann gerade nicht antworten. Bitte versuchen Sie es später erneut oder fragen Sie unser Team."
  },
  en: {
    launch: "Chat with Evelyn", role: "NovaLure’s AI assistant", close: "Close chat",
    intro: "Hi, I’m Evelyn. NovaLure markets new homes across the EU. How can I help?",
    prompts: [
      "How can NovaLure help me?",
      "How does my estate agent receive buyer enquiries?",
      "When is the success fee due?"
    ],
    placeholder: "Ask Evelyn a question", send: "Send question", pending: "Evelyn is looking for an answer…",
    notice: "Some replies are local. Other messages go individually to our CRM and, when needed, to AI. Please leave out personal details.",
    book: "Get a free playbook",
    benefits: {
      general: "Use the worksheets to prepare for buyer calls and track enquiries.",
      agent: "Two worksheets help your team plan the launch and the first buyer call.",
      developer: "Trace a sale back to the original enquiry and the campaign that brought it in.",
      international: "Plan the call and confirm the viewing before the buyer travels."
    },
    contact: "Contact", privacy: "Privacy policy", team: "Ask NovaLure directly",
    failure: "I can’t answer right now. Please try again later or ask our team."
  },
  es: {
    launch: "Chat con Evelyn", role: "Asistente de IA de NovaLure", close: "Cerrar el chat",
    intro: "Hola, soy Evelyn. NovaLure promociona viviendas de obra nueva en toda la UE. ¿En qué puedo ayudarle?",
    prompts: [
      "¿Qué me aporta NovaLure?",
      "¿Cómo recibe mi agencia las consultas de compradores?",
      "¿Cuándo se pagan los honorarios por venta?"
    ],
    placeholder: "Su pregunta para Evelyn", send: "Enviar pregunta", pending: "Evelyn está buscando una respuesta…",
    notice: "Algunas respuestas se generan aquí. Los demás mensajes se envían por separado al CRM y, si hace falta, a la IA. Evite incluir datos personales.",
    book: "Solicitar un playbook gratis",
    benefits: {
      general: "Use las plantillas para preparar la primera llamada y hacer seguimiento de las consultas.",
      agent: "Dos plantillas para preparar el lanzamiento y la primera llamada al comprador.",
      developer: "Identifique la consulta y la campaña que dieron lugar a una venta.",
      international: "Planifique la llamada y confirme la visita antes de que viaje el comprador."
    },
    contact: "Contacto", privacy: "Privacidad", team: "Consultar a NovaLure",
    failure: "Ahora mismo no puedo responder. Inténtelo más tarde o consulte a nuestro equipo."
  }
};

type ChatProps = { locale: Locale; siteKey: string };
type Turn = { question: string; answer: string; offerContact: boolean; showPrompts?: boolean };

function Portrait() {
  return (
    <span className={styles.portrait}>
      <Image src="/images/evelyn-avatar.jpg" alt="" width={52} height={52} unoptimized />
    </span>
  );
}

export function EvelynChat({ locale, siteKey }: ChatProps) {
  const path = usePathname();
  return <ChatSession key={path} locale={locale} siteKey={siteKey} />;
}

function ChatSession({ locale, siteKey }: ChatProps) {
  const t = copy[locale];
  const contact = getPath(locale, "contact") + "?anliegen=neubau#formular";
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const client = useRef<ReturnType<typeof createEvelynChat> | null>(null);
  const request = useRef<AbortController | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState("");
  const [open, setOpen] = useState(false);
  const edition = turns.reduce<ReturnType<typeof suggestedEdition>>((last, turn) => {
    const topic = suggestedEdition(turn.question);
    return topic === "general" ? last : topic;
  }, "general");
  const playbook = getPath(locale, "playbooks") + (edition === "general" ? "" : "?ausgabe=" + edition) + "#anfrage";

  useEffect(() => {
    const button = launcher.current!;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      button.hidden = visible.size > 0;
    });

    // Keep the controls at the foot of the home and developer films usable.
    let filmBar: HTMLElement | null | undefined;
    function position() {
      if (!filmBar) {
        button.style.removeProperty("--film-gap");
        return;
      }
      const { top, bottom } = filmBar.getBoundingClientRect();
      const gap = bottom > window.innerHeight - 92 ? window.innerHeight - top + 12 : 0;
      button.style.setProperty("--film-gap", gap + "px");
    }
    // The destination may finish streaming after the shared layout mounts.
    function observePage() {
      observer.disconnect();
      visible.clear();
      document.querySelectorAll("main #formular, main #anfrage, main footer").forEach(el => observer.observe(el));
      filmBar = document.querySelector('section#start a[href="#ansatz"]')?.parentElement;
      position();
    }
    observePage();
    const changes = new MutationObserver(records => {
      const selector = "main, #formular, #anfrage, footer, section#start";
      if (records.some(record => Array.from(record.addedNodes).some(node =>
        node instanceof Element && (node.matches(selector) || node.querySelector(selector))
      ))) observePage();
    });
    changes.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", position, { passive: true });
    window.addEventListener("resize", position);
    return () => {
      changes.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", position);
      window.removeEventListener("resize", position);
      request.current?.abort();
      request.current = null;
    };
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    function resize() {
      panel.current?.style.setProperty("--view-height", viewport!.height + "px");
      panel.current?.style.setProperty("--view-top", viewport!.offsetTop + "px");
    }
    resize();
    viewport.addEventListener("resize", resize);
    viewport.addEventListener("scroll", resize);
    return () => {
      viewport.removeEventListener("resize", resize);
      viewport.removeEventListener("scroll", resize);
    };
  }, [open]);

  useEffect(() => {
    const transcript = log.current;
    if (transcript && open && (turns.length || pending)) {
      const latest = transcript.lastElementChild as HTMLElement | null;
      if (latest) {
        const reply = latest.querySelector<HTMLElement>(`.${styles.answer}`);
        transcript.scrollTop = latest.offsetHeight > transcript.clientHeight && reply
          ? reply.offsetTop - 16 : latest.offsetTop - 16;
      }
    }
  }, [turns, pending, open]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = draft.trim();
    if (!question || request.current) return;
    setDraft("");
    input.current?.focus();
    const local = localEvelynReply(locale, question);
    if (local) {
      setTurns(previous => [...previous, { question, ...local, offerContact: false }]);
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 45000);
    setPending(question);
    try {
      client.current ??= createEvelynChat(locale, siteKey);
      const result = await client.current(question, controller.signal);
      if (request.current !== controller) return;
      setTurns(previous => [...previous, {
        question, answer: evelynAnswer(locale, result), offerContact: result.status !== "grounded"
      }]);
      if (result.status === "temporarily_unavailable") setDraft(question);
    } catch {
      if (request.current !== controller) return;
      setTurns(previous => [...previous, { question, answer: t.failure, offerContact: true }]);
      setDraft(question);
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) {
        request.current = null;
        setPending("");
      }
    }
  }

  function close() {
    if (request.current) {
      request.current.abort();
      request.current = null;
      setDraft(pending);
      setPending("");
    }
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  const prompts = !pending && (
    <div className={styles.prompts}>
      {t.prompts.map(question => (
        <button type="button" key={question} onClick={() => { setDraft(question); input.current?.focus(); }}>
          {question}<ArrowUpRight size={17} aria-hidden="true" />
        </button>
      ))}
    </div>
  );

  return (
    <>
      <button
        ref={launcher} type="button" className={styles.launcher} aria-label={t.launch}
        aria-controls="evelyn-chat" aria-haspopup="dialog" aria-expanded={open}
        onClick={() => { panel.current?.showModal(); setOpen(true); }}
      >
        <Portrait />
        <span className={styles.label}>{t.launch}</span>
        <MessageCircle aria-hidden="true" size={18} />
      </button>
      <dialog
        ref={panel} id="evelyn-chat" className={styles.panel} aria-label={t.launch}
        onClose={close} onClick={event => {
          if (event.target === event.currentTarget) panel.current?.close();
        }}
      >
        <div className={styles.inner}>
          <div className={styles.head}>
            <Portrait />
            <div><strong>Evelyn</strong><span>{t.role}</span></div>
            <button type="button" aria-label={t.close} onClick={() => panel.current?.close()}>
              <X size={23} aria-hidden="true" />
            </button>
          </div>
          <div ref={log} className={styles.log} role="log" aria-live="polite" aria-label={t.launch} tabIndex={0}>
            <p className={styles.answer}>{t.intro}</p>
            {!turns.length && prompts}
            {turns.map(({ question, answer, offerContact, showPrompts }, index) => (
              <div className={styles.turn} key={index}>
                <p className={styles.question}>{question}</p>
                <div className={styles.answer}>
                  {answer}
                  {offerContact && (
                    <>
                      <a href="mailto:hello@novalure.eu">hello@novalure.eu</a>
                      <Link href={contact} prefetch={false} onClick={() => panel.current?.close()}>{t.team}</Link>
                    </>
                  )}
                </div>
                {showPrompts && index === turns.length - 1 && prompts}
              </div>
            ))}
            {pending && (
              <div className={styles.turn}>
                <p className={styles.question}>{pending}</p>
                <p className={styles.answer}>{t.pending}</p>
              </div>
            )}
          </div>
          <div aria-live="polite">
            {turns.length > 0 && !pending && (
              <a className={styles.playbook} href={playbook} target="_blank" rel="noopener noreferrer">
                <BookOpen size={20} aria-hidden="true" />
                <span><strong>{t.book}</strong>{t.benefits[edition]}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
          <form className={styles.form} onSubmit={send} autoComplete="off">
            <div className={styles.composer}>
              <textarea
                ref={input} name="question" value={draft} aria-label={t.placeholder} aria-describedby="evelyn-notice"
                placeholder={t.placeholder} rows={2} maxLength={2000} readOnly={!!pending}
                onChange={event => setDraft(event.target.value)}
                onKeyDown={event => {
                  if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
              />
              <button type="submit" disabled={!draft.trim() || !!pending} aria-label={t.send}>
                <ArrowUp size={22} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
            <p id="evelyn-notice">{t.notice}</p>
            <div className={styles.links}>
              <Link href={getPath(locale, "privacy") + "#evelyn"} prefetch={false} target="_blank" rel="noopener noreferrer">
                {t.privacy}<ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href={contact} prefetch={false} onClick={() => panel.current?.close()}>{t.contact}</Link>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}

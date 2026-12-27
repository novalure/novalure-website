import { Plus } from "lucide-react";
import type { FaqItem } from "@/content/pages";
import shared from "./DraftHome.module.css";
import styles from "./DeveloperPage.module.css";

type Props = { items?: FaqItem[]; label: string; title: string };

export default function ProjectQuestions({ items, label, title }: Props) {
  if (!items?.length) return null;
  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-title">
      <div className={styles.wrap}>
        <div>
          <p className={shared.kicker}>{label}</p>
          <h2 id="faq-title">{title}</h2>
        </div>
        <div className={styles.questions}>
          {items.map(({ question, answer }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}<Plus size={24} strokeWidth={1.8} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

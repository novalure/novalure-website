import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getSelectedPlaybookKeys,
  playbooks,
  type PlaybookKey
} from "@/lib/playbooks-meta";
import guides from "@/content/playbooks-v3.json";
import { playbookCatalog } from "@/content/playbook-catalog";

const root = process.cwd();

describe("playbook selection and delivery", () => {
  it("delivers one focused playbook for a standard role selection", () => {
    expect(getSelectedPlaybookKeys("de", "developer", false)).toEqual(["de-developer"]);
    expect(getSelectedPlaybookKeys("en", "agent", false)).toEqual(["en-agent"]);
  });

  it("adds the international specialist playbook only when selected", () => {
    expect(getSelectedPlaybookKeys("de", "developer", true)).toEqual([
      "de-developer",
      "de-international"
    ]);
    expect(getSelectedPlaybookKeys("es", "agent", true)).toEqual([
      "es-agent",
      "es-international"
    ]);
  });

  it("publishes exactly three catalogue entries in each locale", () => {
    for (const locale of ["de", "en", "es"] as const) {
      expect(playbookCatalog[locale].map((item) => item.key)).toEqual([
        "developer",
        "agent",
        "international"
      ]);
    }
  });

  it("keeps the PDF titles, catalogue and delivery options aligned", () => {
    const topics = { developer: "project", agent: "owned", international: "international" } as const;
    for (const locale of ["de", "en", "es"] as const) {
      for (const guide of playbookCatalog[locale]) {
        const source = guides[locale][topics[guide.key]];
        expect(guide.title).toBe(source.title);
        expect(playbooks[`${locale}-${guide.key}`].title).toBe(source.title);
      }
    }
  });

  it("maps all nine metadata entries to real current files", () => {
    expect(Object.keys(playbooks)).toHaveLength(9);
    for (const [key, meta] of Object.entries(playbooks) as [PlaybookKey, (typeof playbooks)[PlaybookKey]][]) {
      expect(meta.pages).toBe(meta.type === "agent" ? 15 : 13);
      expect(fs.existsSync(path.join(root, "public", meta.file))).toBe(true);
      expect(fs.existsSync(path.join(root, "public", meta.cover))).toBe(true);
      const stem = path.basename(meta.file, ".pdf");
      expect(fs.existsSync(path.join(root, "public/playbooks/previews", `${stem}-worksheet.png`))).toBe(true);
      expect(fs.existsSync(path.join(root, "public/playbooks/previews", `${stem}-sample.png`))).toBe(true);
      expect(key).toBe(`${meta.locale}-${meta.type}`);
    }
  });
});

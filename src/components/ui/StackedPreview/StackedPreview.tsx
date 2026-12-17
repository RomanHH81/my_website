"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { useTheme } from "@/components/layout/ThemeWrapper";
import styles from "./StackedPreview.module.scss";

type Themed = { light: StaticImageData; dark: StaticImageData };
type View = "site" | "office";

type Props = {
  title: string;
  site: Themed;
  office: Themed;
  /** What the admin picture shows, e.g. "Projektboard". */
  officeLabel: string;
  sizes: string;
};

/** Website and admin area of one project: one straight screenshot, a small switch for the other. */
export default function StackedPreview({ title, site, office, officeLabel, sizes }: Props) {
  const { appearance } = useTheme();
  const [view, setView] = useState<View>("site");

  const views = [
    { id: "site", label: "Website", image: site, alt: `${title}: Website` },
    { id: "office", label: "Verwaltung", image: office, alt: `${title}: Verwaltung, ${officeLabel}` },
  ] as const;
  const current = views.find(({ id }) => id === view) ?? views[0];

  return (
    <div className={styles.preview}>
      <Image key={`${current.id}-${appearance}`} className={styles.image} src={current.image[appearance]} alt={current.alt} placeholder="blur" sizes={sizes} />
      <div className={styles.switch} role="group" aria-label={`${title}: Ansicht wählen`}>
        {views.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>{label}</button>
        ))}
      </div>
    </div>
  );
}

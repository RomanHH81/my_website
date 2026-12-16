"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { useTheme } from "@/components/layout/ThemeWrapper";
import styles from "./StackedPreview.module.scss";

type Themed = { light: StaticImageData; dark: StaticImageData };
type Layer = "office" | "site";

type Props = {
  title: string;
  site: Themed;
  office: Themed;
  /** What the admin picture shows, e.g. "Projektboard". */
  officeLabel: string;
  sizes: string;
};

/** Website and admin area of one project. The layer under the pointer flies to the front and grows. */
export default function StackedPreview({ title, site, office, officeLabel, sizes }: Props) {
  const { appearance } = useTheme();
  const [front, setFront] = useState<Layer | null>(null);

  const layers = [
    { id: "office", image: office, alt: `${title}: Verwaltung, ${officeLabel}` },
    { id: "site", image: site, alt: `${title}: Website` },
  ] as const;

  return (
    <div className={styles.stack} data-front={front ?? undefined} onPointerLeave={(event) => { if (event.pointerType === "mouse") setFront(null); }}>
      {layers.map(({ id, image, alt }) => (
        <button
          key={id}
          type="button"
          className={`${styles.layer} ${styles[id]}`}
          aria-pressed={front === id}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setFront(id); }}
          onClick={() => setFront(id)}
        >
          <Image src={image[appearance]} alt={alt} placeholder="blur" sizes={sizes} />
        </button>
      ))}
    </div>
  );
}

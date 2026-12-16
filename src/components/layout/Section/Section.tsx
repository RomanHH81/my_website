import Container from "../Container/Container";
import styles from "./Section.module.scss";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({
  id,
  title,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${styles.section} ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      <Container>
        <h2 className={styles.sectionTitle} id={`${id}-heading`}>
          {title}
        </h2>
        <div className={styles.sectionBody}>{children}</div>
      </Container>
    </section>
  );
}

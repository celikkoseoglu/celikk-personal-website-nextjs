import type { ReactNode } from "react";
import styles from "../../stylesheets/components/Util/Section.module.sass";

const { sectionPadding, sectionBackground } = styles;

interface SectionProps {
  className?: string | null;
  children: ReactNode;
}

const Section = ({ className = null, children }: SectionProps) => (
  <section className={`${sectionBackground} ${sectionPadding} ${className}`}>
    {children}
  </section>
);

export default Section;

import type { ReactNode } from "react";
import styles from "../../stylesheets/components/Footer/SocialMediaIcon.module.sass";

const { inlineListItem } = styles;

interface SocialMediaIconProps {
  className?: string | null;
  children: ReactNode;
  link: string;
  ariaLabel: string;
}

const SocialMediaIcon = ({
  className = null,
  children,
  link,
  ariaLabel
}: SocialMediaIconProps) => (
  <li className={inlineListItem}>
    <a className={className ?? undefined} href={link} aria-label={ariaLabel}>
      {children}
    </a>
  </li>
);

export default SocialMediaIcon;

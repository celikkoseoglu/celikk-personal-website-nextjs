import type { ReactNode } from "react";
import styles from "../../stylesheets/components/Util/Row.module.sass";

const { row } = styles;

interface RowProps {
  className?: string | null;
  children?: ReactNode;
}

const Row = ({ className = null, children = null }: RowProps) => (
  <div className={`${className} ${row}`}>{children}</div>
);

export default Row;

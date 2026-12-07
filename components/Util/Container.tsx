import type { ReactNode } from "react";
import styles from "../../stylesheets/components/Util/Container.module.sass";

const { container, padding } = styles;

interface ContainerProps {
  className?: string | null;
  children?: ReactNode;
  noPadding?: boolean;
}

const Container = ({
  className = null,
  children = null,
  noPadding = false
}: ContainerProps) => (
  <div className={`${className} ${container} ${!noPadding && padding}`}>
    {children}
  </div>
);

export default Container;

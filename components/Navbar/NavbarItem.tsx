import type { ReactNode } from "react";
import { Link } from "react-scroll";
import UnstyledLink from "../Util/UnstyledLink";
import styles from "../../stylesheets/components/Navbar/NavbarItem.module.sass";
import { SCROLL_DURATION, SCROLL_OFFSET } from "../../utils/Constants.utils";

const { navLink } = styles;

interface NavbarItemProps {
  children: ReactNode;
  reference?: string | null;
  href?: string | null;
  className?: string | null;
}

const NavbarItem = ({
  children,
  reference = null,
  href = null,
  className = null
}: NavbarItemProps) => {
  if (reference != null) {
    return (
      <Link
        className={`${className} page-scroll ${navLink}`}
        to={reference}
        smooth
        offset={SCROLL_OFFSET}
        duration={SCROLL_DURATION}
        ignoreCancelEvents={false}
        href="/"
      >
        {children}
      </Link>
    );
  }

  if (href == null) {
    return null;
  }

  return (
    <UnstyledLink className={`${className} ${navLink}`} to={href}>
      {children}
    </UnstyledLink>
  );
};

export default NavbarItem;

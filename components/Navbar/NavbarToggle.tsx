import styles from "../../stylesheets/components/Navbar/NavbarToggle.module.sass";

const { line, line1, line2, navbarToggle } = styles;

interface NavbarToggleProps {
  collapsed: boolean;
  onClickMethod: (collapsed: boolean) => void;
  className?: string | null;
}

const NavbarToggle = ({
  collapsed,
  onClickMethod,
  className = null
}: NavbarToggleProps) => (
  <button
    type="button"
    aria-label="Navbar Toggle"
    onClick={() => onClickMethod(!collapsed)}
    className={`${className} ${navbarToggle}`}
  >
    <span className={`${line} ${!collapsed && line1}`} />
    <span className={`${line} ${!collapsed && line2}`} />
  </button>
);

export default NavbarToggle;

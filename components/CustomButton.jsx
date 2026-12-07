import PropTypes from "prop-types";
import {
  customButton,
  customButtonDark,
  textCenter
} from "../stylesheets/components/CustomButton.module.sass";
import UnstyledLink from "./Util/UnstyledLink";
import useDarkMode from "use-dark-mode";

const CustomButton = ({ text, to = null, href = null, className = null }) => {
  const darkMode = useDarkMode();

  return (
    <UnstyledLink
      to={to}
      href={href}
      className={`${textCenter} ${customButton} ${className} ${
        darkMode.value ? customButtonDark : null
      }`}
    >
      {text}
    </UnstyledLink>
  );
};

CustomButton.propTypes = {
  text: PropTypes.string.isRequired,
  to: PropTypes.string,
  href: PropTypes.string,
  className: PropTypes.string
};

export default CustomButton;

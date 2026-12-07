import styles from "../stylesheets/components/CustomButton.module.sass";
import UnstyledLink from "./Util/UnstyledLink";
import useDarkMode from "use-dark-mode";

const { customButton, customButtonDark, textCenter } = styles;

interface CustomButtonProps {
  text: string;
  to: string;
  className?: string | null;
}

const CustomButton = ({ text, to, className = null }: CustomButtonProps) => {
  const darkMode = useDarkMode();

  return (
    <UnstyledLink
      to={to}
      className={`${textCenter} ${customButton} ${className} ${
        darkMode.value ? customButtonDark : null
      }`}
    >
      {text}
    </UnstyledLink>
  );
};

export default CustomButton;

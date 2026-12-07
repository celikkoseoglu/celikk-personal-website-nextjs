import styles from "../../stylesheets/components/BlogShowcase/BlogShowcaseButton.module.sass";
import UnstyledLink from "../Util/UnstyledLink";

const { square, montserrat, textColor, shadowMargin } = styles;

interface BlogShowcaseButtonProps {
  link: string;
  text: string;
  className?: string | null;
}

const BlogShowcaseButton = ({
  link,
  text,
  className = null
}: BlogShowcaseButtonProps) => (
  <div className={shadowMargin}>
    <UnstyledLink to={link}>
      <p className={`${className} ${montserrat} ${square} ${textColor}`}>
        {text}
      </p>
    </UnstyledLink>
  </div>
);

export default BlogShowcaseButton;

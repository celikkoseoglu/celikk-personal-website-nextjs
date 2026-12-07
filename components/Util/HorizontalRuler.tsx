import styles from "../../stylesheets/components/Util/HorizontalRuler.module.sass";

const { thick, main } = styles;

interface HorizontalRulerProps {
  isThick?: boolean;
  className?: string | null;
}

const HorizontalRuler = ({
  isThick = false,
  className = null
}: HorizontalRulerProps) => {
  return <hr className={`${className} ${main} ${isThick && thick}`} />;
};

export default HorizontalRuler;

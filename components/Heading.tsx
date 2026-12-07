import styles from "../stylesheets/components/Heading.module.sass";

import HorizontalRuler from "./Util/HorizontalRuler";
import Row from "./Util/Row";
import Container from "./Util/Container";

const { title, titleRow, ruler, backgroundColor } = styles;

interface HeadingProps {
  id: string;
  text?: string | null;
  className?: string | null;
}

const Heading = ({ id, text = null, className = null }: HeadingProps) => (
  <div className={backgroundColor}>
    <Container>
      <Row className={titleRow}>
        <h2 id={id} className={`${title} ${className}`}>
          {text}
        </h2>
        <HorizontalRuler isThick className={ruler} />
      </Row>
    </Container>
  </div>
);

export default Heading;

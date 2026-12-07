import Markdown from "markdown-to-jsx";
import styles from "../../stylesheets/components/Section/AboutMe.module.sass";
import Section from "../Util/Section";
import Container from "../Util/Container";
import Row from "../Util/Row";
import aboutMe from "../../data/aboutMe.json";

const { description, image, descriptionRow, listPadding } = styles;

const AboutMe = () => (
  <Section>
    <Container>
      <Row className={descriptionRow}>
        <div className={description}>
          <p>{aboutMe.descriptionHead}</p>

          <Markdown className={listPadding}>
            {aboutMe.items.join("\n")}
          </Markdown>

          <p>{aboutMe.descriptionTail}</p>
        </div>
        <img
          className={image}
          alt={aboutMe.portraitAlt}
          src="/images/aboutMe/celik.jpg"
        />
      </Row>
    </Container>
  </Section>
);

export default AboutMe;

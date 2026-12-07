import styles from "../stylesheets/components/Hero.module.sass";

const { introFont, introMargin, introHeadingStyle, introLeadInStyle, box } =
  styles;

interface HeroProps {
  introHeading: string;
  introLeadIn: string;
  resumeButtonText: string;
  resumeLink: string;
}

const Hero = ({
  introHeading,
  introLeadIn,
  resumeButtonText,
  resumeLink
}: HeroProps) => (
  <div className={`${introMargin}`}>
    <div className={`${introHeadingStyle} ${introFont}`}>{introHeading}</div>
    <div className={`${introLeadInStyle} ${introFont}`}>{introLeadIn}</div>
    <a href={resumeLink} className={`${box} ${introFont}`}>
      {resumeButtonText}
    </a>
  </div>
);

export default Hero;

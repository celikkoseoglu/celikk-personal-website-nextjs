import Row from "../Util/Row";
import styles from "../../stylesheets/components/Footer/Footer.module.sass";
import SocialMediaBar from "./SocialMediaBar";
import Signature from "../Signature";
import GithubStatistics from "../GithubStatistics";
import Container from "../Util/Container";
import footer from "../../data/footer.json";
import githubStats from "../../data/githubStats.json";

const {
  footerStyle,
  footerDarkText,
  footerLightText,
  leftText,
  lineSeparator,
  footerName,
  footerList,
  footerLinks,
  signature,
  footerLeft,
  footerRight,
  footerListDescription,
  footerListContainer,
  footerLocation,
  footerGithubStats,
  footerGithubStatsLink,
  footerGithubStatsDiv
} = styles;

const Footer = () => (
  <footer className={footerStyle}>
    <Container noPadding>
      <Row>
        <div className={`${footerLeft} ${lineSeparator}`}>
          <p className={`${leftText} ${footerLightText}`}>{footer.leftText}</p>
        </div>

        <div className={`${footerRight}`}>
          <p className={`${footerLightText} ${footerName}`}>{footer.title}</p>
          <p className={`${footerLightText} ${footerLocation}`}>
            {footer.location}
          </p>
          <SocialMediaBar socialMediaLinks={footer.socialMediaLinks} />
          <div className={footerListContainer}>
            <p className={`${footerListDescription} ${footerLightText}`}>
              {footer.linkText}
            </p>
            <ul className={`${footerLightText} ${footerList}`}>
              {footer.links.map((link, index) => (
                <li key={link} className={footerLinks}>
                  <a href={link} className={footerDarkText}>
                    {footer.videos[index]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Row>

      <Signature isDark className={signature} />

      <div className={footerGithubStatsDiv}>
        <a href={footer.githubLink} className={footerGithubStatsLink}>
          <GithubStatistics
            className={`${footerDarkText} ${footerGithubStats}`}
            repo={githubStats.repo}
            username={githubStats.username}
          />
        </a>
      </div>
    </Container>
  </footer>
);

export default Footer;

import {
  FaTwitter,
  FaEnvelope,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn
} from "react-icons/fa";
import SocialMediaIcon from "./SocialMediaIcon";
import styles from "../../stylesheets/components/Footer/SocialMediaBar.module.sass";

const {
  facebook,
  github,
  instagram,
  linkedin,
  mail,
  twitter,
  socialMediaButton,
  noVerticalMargin,
  inlineList
} = styles;

export interface SocialMediaLinks {
  twitterLink: string;
  twitterAriaLabel: string;
  facebookLink: string;
  facebookAriaLabel: string;
  linkedinLink: string;
  linkedinAriaLabel: string;
  githubLink: string;
  githubAriaLabel: string;
  instagramLink: string;
  instagramAriaLabel: string;
  emailLink: string;
  emailAriaLabel: string;
}

interface SocialMediaBarProps {
  socialMediaLinks: SocialMediaLinks;
  buttonBackground?: string | null;
}

const SocialMediaBar = ({
  socialMediaLinks,
  buttonBackground = null
}: SocialMediaBarProps) => (
  <>
    <ul className={`${inlineList} ${noVerticalMargin}`}>
      <SocialMediaIcon
        className={`${twitter} ${socialMediaButton} ${buttonBackground}`}
        link={socialMediaLinks.twitterLink}
        ariaLabel={socialMediaLinks.twitterAriaLabel}
      >
        <FaTwitter />
      </SocialMediaIcon>
      <SocialMediaIcon
        className={`${facebook} ${socialMediaButton} ${buttonBackground}`}
        link={socialMediaLinks.facebookLink}
        ariaLabel={socialMediaLinks.facebookAriaLabel}
      >
        <FaFacebookF />
      </SocialMediaIcon>
      <SocialMediaIcon
        className={`${linkedin} ${socialMediaButton} ${buttonBackground}`}
        link={socialMediaLinks.linkedinLink}
        ariaLabel={socialMediaLinks.linkedinAriaLabel}
      >
        <FaLinkedinIn />
      </SocialMediaIcon>
      <SocialMediaIcon
        className={`${github} ${socialMediaButton} ${buttonBackground}`}
        link={socialMediaLinks.githubLink}
        ariaLabel={socialMediaLinks.githubAriaLabel}
      >
        <FaGithub />
      </SocialMediaIcon>
      <SocialMediaIcon
        className={`${instagram} ${socialMediaButton} ${buttonBackground}`}
        link={socialMediaLinks.instagramLink}
        ariaLabel={socialMediaLinks.instagramAriaLabel}
      >
        <FaInstagram />
      </SocialMediaIcon>
      <SocialMediaIcon
        className={`${mail} ${socialMediaButton} ${buttonBackground}`}
        link={socialMediaLinks.emailLink}
        ariaLabel={socialMediaLinks.emailAriaLabel}
      >
        <FaEnvelope />
      </SocialMediaIcon>
    </ul>
  </>
);

export default SocialMediaBar;

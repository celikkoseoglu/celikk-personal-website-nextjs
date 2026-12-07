import styles from "../stylesheets/components/ProjectCard.module.sass";
import UnstyledLink from "./Util/UnstyledLink";

const {
  point,
  imageDiv,
  description,
  contentDiv,
  mobileDescription,
  desktopDescription
} = styles;

interface ProjectCardProps {
  imageLink: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  text: string;
  blogPost: string;
}

const ProjectCard = ({
  imageLink,
  imageAlt,
  title,
  subtitle,
  text,
  blogPost
}: ProjectCardProps) => {
  return (
    <div className={point}>
      <UnstyledLink to={`/blog/${blogPost}`}>
        <div className={contentDiv}>
          <img className={imageDiv} src={imageLink} alt={imageAlt} />
          <div className={description}>
            <h4>{title}</h4>
            <h6>{subtitle}</h6>
            <p className={desktopDescription}>{text}</p>
          </div>
          <p className={mobileDescription}>{text}</p>
        </div>
      </UnstyledLink>
    </div>
  );
};

export default ProjectCard;

import styles from "../stylesheets/components/SkillCard.module.sass";

const { contentDiv, description, image, imageDiv } = styles;

interface SkillCardProps {
  imageLink: string;
  imageAlt: string;
  text: string;
}

const SkillCard = ({ imageLink, imageAlt, text }: SkillCardProps) => {
  return (
    <div className={contentDiv}>
      <div className={imageDiv}>
        <img className={image} src={imageLink} alt={imageAlt} />
      </div>
      <p className={description}>{text}</p>
    </div>
  );
};

export default SkillCard;

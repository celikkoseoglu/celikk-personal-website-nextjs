import styles from "../../stylesheets/components/BlogShowcase/BlogShowcaseCard.module.sass";
import UnstyledLink from "../Util/UnstyledLink";
import { BLOG_LINK } from "../../utils/Constants.utils";
import type { BlogPostMeta } from "../../types/blog";

const {
  square,
  montserrat,
  timestampStyle,
  subtitleStyle,
  titleStyle,
  description
} = styles;

interface BlogShowcaseCardProps {
  post: BlogPostMeta;
  className?: string | null;
}

const BlogShowcaseCard = ({
  post,
  className = null
}: BlogShowcaseCardProps) => {
  const { data, slug } = post;

  return (
    <div className={`${square} ${className}`}>
      <UnstyledLink to={`${BLOG_LINK}${slug}`}>
        <div className={description}>
          <h6 className={`${montserrat} ${titleStyle}`}>{data.title.post}</h6>
          <p className={subtitleStyle}>{data.description}</p>
        </div>
        <p className={`${timestampStyle} ${montserrat}`}>
          {data.date} - {data.readTime} read
        </p>
      </UnstyledLink>
    </div>
  );
};

export default BlogShowcaseCard;

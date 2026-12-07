import UnstyledLink from "../Util/UnstyledLink";
import styles from "../../stylesheets/components/Blog/BlogItem.module.sass";
import { BLOG_LINK } from "../../utils/Constants.utils";
import type { BlogPostMeta } from "../../types/blog";

const { blogItemLink } = styles;

const formatDate = (date: string): string => {
  const dateObject = new Date(date);
  const currDate = dateObject.getDate();
  const currMonth = dateObject.getMonth() + 1; // Months are zero based
  const currYear = dateObject.getFullYear();
  return `${currDate}.${currMonth}.${currYear}`;
};

interface BlogItemProps {
  post: BlogPostMeta;
  className: string;
}

const BlogItem = ({ post, className }: BlogItemProps) => {
  const { data, slug } = post;

  return (
    <div className={className}>
      <UnstyledLink to={`${BLOG_LINK}${slug}`} className={blogItemLink}>
        <h4>{data.title.post}</h4>
        <h6>
          {formatDate(data.date)} - {data.readTime}
        </h6>
        <p>{data.description}</p>
      </UnstyledLink>
    </div>
  );
};

export default BlogItem;

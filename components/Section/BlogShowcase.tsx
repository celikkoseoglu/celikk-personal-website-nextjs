import Section from "../Util/Section";
import styles from "../../stylesheets/components/Section/BlogShowcase.module.sass";
import Container from "../Util/Container";
import Row from "../Util/Row";
import BlogShowcaseCard from "../BlogShowcase/BlogShowcaseCard";
import BlogShowcaseButton from "../BlogShowcase/BlogShowcaseButton";
import { BLOG_LINK } from "../../utils/Constants.utils";
import type { BlogPostMeta } from "../../types/blog";
import blogShowcase from "../../data/blogShowcase.json";

const { blogPostCardsRow, blogShowcaseCard, blogShowcaseContainer } = styles;

const NUMBER_OF_LATEST_BLOG_CARDS_TO_RENDER_ON_DESKTOP = 8;
const NUMBER_OF_LATEST_BLOG_CARDS_TO_RENDER_ON_MOBILE = 6;

interface BlogShowcaseProps {
  allPosts: BlogPostMeta[];
}

const BlogShowcase = ({ allPosts }: BlogShowcaseProps) => {
  const latestPosts = allPosts.slice(
    0,
    NUMBER_OF_LATEST_BLOG_CARDS_TO_RENDER_ON_DESKTOP
  );

  return (
    <Section>
      <Container className={blogShowcaseContainer}>
        <Row className={blogPostCardsRow}>
          {latestPosts.map((blogItem, index) => (
            <BlogShowcaseCard
              post={blogItem}
              className={
                index >= NUMBER_OF_LATEST_BLOG_CARDS_TO_RENDER_ON_MOBILE
                  ? blogShowcaseCard
                  : null
              }
              key={blogItem.slug}
            />
          ))}
        </Row>
        <BlogShowcaseButton
          link={BLOG_LINK}
          text={blogShowcase.viewAllBlogPostsButton}
        />
      </Container>
    </Section>
  );
};

export default BlogShowcase;

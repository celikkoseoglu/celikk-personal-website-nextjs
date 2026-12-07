import type { GetStaticProps } from "next";
import BlogItem from "../../components/Blog/BlogItem";
import Row from "../../components/Util/Row";
import styles from "../../stylesheets/Blog.module.sass";
import BlogFooter from "../../components/Footer/BlogFooter";
import HorizontalRuler from "../../components/Util/HorizontalRuler";
import BlogNavbar from "../../components/Navbar/BlogNavbar";
import GrowingCircleAnimation from "../../components/Animations/GrowingCircleAnimation";
import getMeta from "../../components/Util/MetaGenerator";
import { getAllPosts } from "../../lib/api";
import type { BlogPostMeta } from "../../types/blog";
import blog from "../../data/blog.json";
import blogNavbar from "../../data/blogNavbar.json";

const {
  blogItemMargin,
  blogNavbarMargin,
  blogStyle,
  blogSubtitleFont,
  blogTitleFont,
  circularImage,
  fontColorTransition,
  footerStyle,
  noMargin,
  profilePicture,
  verticalCenter
} = styles;

interface BlogProps {
  allPosts: BlogPostMeta[];
}

export default function Blog({ allPosts }: BlogProps) {
  const meta = getMeta(
    blog.pageTitle,
    blog.pageDescription,
    "/images/meta/blog.png",
    blog.metaImageAlt
  );

  const getBlogItem = (post: BlogPostMeta) => (
    <BlogItem post={post} className={blogItemMargin} key={post.slug} />
  );

  return (
    <div>
      {meta}
      <GrowingCircleAnimation />
      <div className={blogStyle}>
        <BlogNavbar
          headerText={blogNavbar.blogBranding}
          brandingLink={blogNavbar.homeLink}
          className={blogNavbarMargin}
        />
        <Row className={`${blogItemMargin} ${verticalCenter}`}>
          <div>
            <img
              className={`${circularImage} ${profilePicture}`}
              src="/images/blog/PP.jpg"
              alt={blog.imageAlt}
            />
          </div>
          <div>
            <p
              className={`${blogTitleFont} ${noMargin} ${fontColorTransition}`}
            >
              {blog.title}
            </p>
            <p
              className={`${blogSubtitleFont} ${noMargin} ${fontColorTransition}`}
            >
              {blog.subtitle}
            </p>
          </div>
        </Row>

        {allPosts.map((post) => getBlogItem(post))}

        <HorizontalRuler />
      </div>
      <div className={footerStyle}>
        <BlogFooter />
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps<BlogProps> = async () => {
  const allPosts = getAllPosts();

  return {
    props: { allPosts }
  };
};

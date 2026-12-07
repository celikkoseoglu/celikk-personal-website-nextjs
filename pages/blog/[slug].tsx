import type { GetStaticPaths, GetStaticProps } from "next";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";
import { getAllPosts, getPostBySlug } from "../../lib/api";
import type { BlogPostMeta } from "../../types/blog";
import HorizontalRuler from "../../components/Util/HorizontalRuler";
import BlogFooter from "../../components/Footer/BlogFooter";
import BlogNavbar from "../../components/Navbar/BlogNavbar";
import GrowingCircleAnimation from "../../components/Animations/GrowingCircleAnimation";
import styles from "../../stylesheets/BlogPost.module.sass";
import BlogPostMarkdown from "../../components/Blog/BlogPostMarkdown";
import blogNavbar from "../../data/blogNavbar.json";
import NoSSR from "../../components/Util/NoSSR";
import getMeta from "../../components/Util/MetaGenerator";
import { serialize } from "next-mdx-remote/serialize";

const { blogContainer, blogPostNavbarMargin, footerStyle } = styles;

type PostPageProps = {
  post: BlogPostMeta & { content: MDXRemoteSerializeResult };
};

export default function Post({ post }: PostPageProps) {
  const meta = getMeta(
    post.data.title.page,
    post.data.description,
    post.data.cover.image,
    post.data.cover.alt
  );

  const content = (
    <>
      {meta}
      <>
        <NoSSR>
          <GrowingCircleAnimation />
        </NoSSR>

        <div className={blogContainer}>
          <BlogNavbar
            headerText={blogNavbar.blogBranding}
            headerLink={blogNavbar.blogLink}
            brandingLink={blogNavbar.homeLink}
            className={blogPostNavbarMargin}
          />

          <BlogPostMarkdown content={post.content} />

          <HorizontalRuler />
        </div>
        <div className={footerStyle}>
          <BlogFooter />
        </div>
      </>
    </>
  );

  return content;
}

export const getStaticProps: GetStaticProps<
  PostPageProps,
  { slug: string }
> = async ({ params }) => {
  const slug = params?.slug;
  if (!slug) {
    throw new Error("getStaticProps: missing slug parameter");
  }

  const post = getPostBySlug(slug, true);

  const content = await serialize(post.content);

  return {
    props: {
      post: {
        ...post,
        content
      }
    }
  };
};

export const getStaticPaths: GetStaticPaths<{ slug: string }> = async () => {
  const posts = getAllPosts();

  return {
    paths: posts.map((post) => {
      return {
        params: {
          slug: post.slug
        }
      };
    }),
    fallback: false
  };
};

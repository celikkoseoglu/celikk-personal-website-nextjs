import AboutMe from "../components/Section/AboutMe";
import NavigationBar from "../components/Navbar/NavigationBar";
import Landing from "../components/Section/Landing";
import Projects from "../components/Section/Projects";
import styles from "../stylesheets/Home.module.sass";
import Skills from "../components/Section/Skills";
import Footer from "../components/Footer/Footer";
import BlogShowcase from "../components/Section/BlogShowcase";
import getMeta from "../components/Util/MetaGenerator";
import { getAllPosts } from "../lib/api";
import type { BlogPostMeta } from "../types/blog";
import Heading from "../components/Heading";
import type { GetStaticProps } from "next";
import content from "../data/content.json";

const { footerSpacingBackground, footerPadding } = styles;

interface HomeProps {
  allPosts: BlogPostMeta[];
}

export default function Home({ allPosts }: HomeProps) {
  const meta = getMeta(
    content.pageTitle,
    content.pageDescription,
    "/images/meta/home.png",
    content.metaImageAlt
  );

  return (
    <>
      {meta}
      <NavigationBar />
      <Landing
        id={content.landingReference}
        arrowAnimationReference={content.aboutMeReference}
      />
      <Heading id={content.aboutMeReference} text={content.aboutMeTitle} />
      <AboutMe />
      <Heading id={content.projectsReference} text={content.projectsTitle} />
      <Projects />
      <Heading id={content.skillsReference} text={content.skillsTitle} />
      <Skills />
      <Heading
        id={content.latestBlogPostsReference}
        text={content.latestBlogPostsTitle}
      />
      <BlogShowcase allPosts={allPosts} />

      <div
        id={content.contactReference}
        className={`${footerSpacingBackground} ${footerPadding}`}
      >
        <Footer />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const allPosts = getAllPosts();

  return {
    props: { allPosts }
  };
};

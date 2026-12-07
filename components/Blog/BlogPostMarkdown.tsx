import { isValidElement } from "react";
import type { ReactNode } from "react";
import MediaCarousel from "./MediaCarousel";
import styles from "../../stylesheets/components/Blog/BlogPostMarkdown.module.sass";
import { MDXRemote } from "next-mdx-remote";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";
import Code from "./Code";

const { blogPostStyle } = styles;

const toText = (node: ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(toText).join("");
  }
  return "";
};

// Adapts MDX's <pre><code className="language-x">…</code></pre> shape to Code's
// own interface so Code is not coupled to MDX internals.
const MdxPre = ({ children }: { children?: ReactNode }) => {
  if (
    !isValidElement<{ className?: unknown; children?: ReactNode }>(children)
  ) {
    return <pre>{children}</pre>;
  }

  const { className, children: codeChildren } = children.props;
  let language = "text";
  if (typeof className === "string") {
    language = className.replace(/^language-/, "");
  } else if (process.env.NODE_ENV !== "production") {
    console.warn(
      "MDX code block is missing a language class; rendering as plain text."
    );
  }

  return <Code language={language} source={toText(codeChildren)} />;
};

const components = {
  pre: MdxPre,
  MediaCarousel
};

interface BlogPostMarkdownProps {
  content: MDXRemoteSerializeResult;
}

const BlogPostMarkdown = ({ content }: BlogPostMarkdownProps) => (
  <div className={blogPostStyle}>
    <MDXRemote {...content} components={components} />
  </div>
);

export default BlogPostMarkdown;

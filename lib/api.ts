import fs from "fs";
import { join } from "path";
import matter from "gray-matter";
import type {
  BlogPostFrontmatter,
  BlogPostMeta,
  BlogPostWithContent
} from "../types/blog";
import { isRecord, type UnknownRecord } from "../utils/guards";

const postsDirectory = join(process.cwd(), "_posts");

const readString = (record: UnknownRecord, key: string, path: string) => {
  const value = record[key];
  if (typeof value !== "string") {
    throw new Error(
      `Invalid blog frontmatter: "${path}${key}" must be a string`
    );
  }
  return value;
};

const readRecord = (record: UnknownRecord, key: string): UnknownRecord => {
  const value = record[key];
  if (!isRecord(value)) {
    throw new Error(`Invalid blog frontmatter: "${key}" must be an object`);
  }
  return value;
};

const parseFrontmatter = (data: unknown): BlogPostFrontmatter => {
  if (!isRecord(data)) {
    throw new Error("Invalid blog frontmatter: expected an object");
  }

  const title = readRecord(data, "title");
  const cover = readRecord(data, "cover");
  const author = readRecord(data, "author");

  return {
    title: {
      page: readString(title, "page", "title."),
      post: readString(title, "post", "title.")
    },
    description: readString(data, "description", ""),
    date: readString(data, "date", ""),
    readTime: readString(data, "readTime", ""),
    cover: {
      image: readString(cover, "image", "cover."),
      alt: readString(cover, "alt", "cover.")
    },
    author: {
      name: readString(author, "name", "author."),
      picture: readString(author, "picture", "author.")
    }
  };
};

export function getPostSlugs(): string[] {
  return fs.readdirSync(postsDirectory);
}

export function getPostBySlug(
  slug: string,
  includeContent: true
): BlogPostWithContent;
export function getPostBySlug(
  slug: string,
  includeContent?: false
): BlogPostMeta;
export function getPostBySlug(
  slug: string,
  includeContent = false
): BlogPostMeta | BlogPostWithContent {
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = join(postsDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const post: BlogPostMeta = {
    slug: realSlug,
    data: parseFrontmatter(data)
  };

  // content does not need to be included when we're not loading the full
  // blog post. Useful when optimising page load times and when you only
  // need blog posts' metadata instead of full content
  if (includeContent) {
    return { ...post, content };
  }

  return post;
}

export function getAllPosts(): BlogPostMeta[] {
  return (
    getPostSlugs()
      .map((slug) => getPostBySlug(slug, false))
      // sort posts by date in descending order
      .sort((post1, post2) => (post1.data.date > post2.data.date ? -1 : 1))
  );
}

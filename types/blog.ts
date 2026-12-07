export interface BlogPostFrontmatter {
  title: {
    page: string;
    post: string;
  };
  description: string;
  date: string;
  readTime: string;
  cover: {
    image: string;
    alt: string;
  };
  author: {
    name: string;
    picture: string;
  };
}

export interface BlogPostMeta {
  slug: string;
  data: BlogPostFrontmatter;
}

export interface BlogPostWithContent extends BlogPostMeta {
  content: string;
}

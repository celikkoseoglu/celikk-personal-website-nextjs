import type { BlogPost } from "../lib/api";

export const NUMBER_OF_LATEST_BLOG_CARDS_TO_RENDER_ON_DESKTOP = 8;
export const NUMBER_OF_LATEST_BLOG_CARDS_TO_RENDER_ON_MOBILE = 6;

export const retrieveLatestBlogPosts = (allPosts: BlogPost[]): BlogPost[] => {
  return allPosts.slice(0, NUMBER_OF_LATEST_BLOG_CARDS_TO_RENDER_ON_DESKTOP);
};

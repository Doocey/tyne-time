import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

/** All posts, newest first, sorted by frontmatter `date` (not file order). */
export const getSortedPosts = async (): Promise<Post[]> =>
  (await getCollection("posts")).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

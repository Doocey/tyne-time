import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const postsCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.date(),
      description: z.string().optional(),
      url: z.string(),
      image: image().optional(),
      image_alt: z.string().optional(),
      categories: z.array(z.string()).min(1)
    })
});

export const collections = {
  posts: postsCollection
};

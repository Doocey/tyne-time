import type { APIRoute } from "astro";
import rss from "@astrojs/rss";
import { getSortedPosts } from "@utils/posts";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";

export const GET: APIRoute = async (context) => {
  if (!context.site) {
    throw new Error("`site` must be set in astro.config.mjs");
  }

  const posts = await getSortedPosts();
  const latestPost = posts.at(0);

  if (!latestPost) {
    throw new Error("No posts found to build the RSS feed");
  }

  return rss({
    xmlns: {
      atom: "http://www.w3.org/2005/Atom",
      media: "http://search.yahoo.com/mrss/"
    },
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      ...post.data,
      link: post.data.url,
      pubDate: post.data.date,
      ...(post.data.image && {
        customData: `<media:content
          type="image/${post.data.image.format == "jpg" ? "jpeg" : "png"}"
          width="${post.data.image.width}"
          height="${post.data.image.height}"
          medium="image"
          url="https://www.tynetime.com${post.data.image.src}" />`
      })
    })),
    customData: [
      "<language>en-GB</language>",
      `<lastBuildDate>${latestPost.data.date.toUTCString()}</lastBuildDate>`,
      `<atom:link href="https://www.tynetime.com/rss.xml" rel="self" type="application/rss+xml" />`
    ].join(" ")
  });
};

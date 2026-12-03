import type { APIRoute } from "astro";
import { getSortedPosts } from "@utils/posts";
import { slugify } from "@utils/slugify";

export const GET: APIRoute = async ({ request }) => {
  const { url } = request;
  const { hostname, port, protocol } = new URL(url);

  const baseUrl = import.meta.env.PROD
    ? `https://www.tynetime.com`
    : `${protocol}//${hostname}:${port}`;

  const posts = await getSortedPosts();
  const latestPost = posts.at(0);

  if (!latestPost) {
    throw new Error("No posts found to build the sitemap");
  }

  const categories = [
    ...new Set(posts.map((post) => post.data.categories).flat())
  ];

  const primaryPages = [
    "/about/",
    "/advertise/",
    "/contact/",
    "/newcastle-on-tv/"
  ];

  const primaryPagesXmlString = primaryPages.map(
    (page) => `<url>
  <loc>${baseUrl}${page}</loc>
  </url>`
  );

  primaryPagesXmlString.push(`<url>
    <loc>${baseUrl}/</loc>
    <lastmod>${latestPost.data.date.toISOString()}</lastmod>
    </url>`);

  const postsXmlString = posts.map(
    (singlePost) => `<url>
    <loc>${baseUrl}${singlePost.data.url}</loc>
    ${
      singlePost.data.image
        ? `<image:image>
      <image:loc>${baseUrl}${singlePost.data.image.src}</image:loc>
    </image:image>`
        : ""
    }
    <lastmod>${singlePost.data.date.toISOString()}</lastmod>
    </url>`
  );

  const categoriesXmlString = categories.map(
    (singleCategory) => `<url>
    <loc>${baseUrl}/categories/${slugify(singleCategory)}/</loc>
    </url>`
  );

  const completeXmlString = [
    ...primaryPagesXmlString.reverse(),
    ...postsXmlString,
    ...categoriesXmlString
  ];

  const xmlString = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap.xsl" ?>
    <urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd http://www.google.com/schemas/sitemap-image/1.1 http://www.google.com/schemas/sitemap-image/1.1/sitemap-image.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${completeXmlString.join(" ").trim()}
    </urlset>`;

  return new Response(xmlString, {
    headers: new Headers({
      "Content-Type": "text/xml"
    })
  });
};

import { micromark } from "micromark";

interface ExcerptOptions {
  body?: string;
  characterLimit: number;
}

export const createExcerpt = ({
  body = "",
  characterLimit
}: ExcerptOptions): string => {
  // Allow the ampersand (&) symbol in the <PostCard />
  return micromark(body)
    .replaceAll("&amp;", "&")
    .split("\n")
    .map((str) => str.replace(/<\/?[^>]+(>|$)/g, "").split("\n"))
    .flat()
    .join(" ")
    .slice(0, characterLimit)
    .split(" ")
    .slice(0, -1)
    .join(" ");
};

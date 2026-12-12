import { getArticleHref } from "@/lib/articles/urls";

export const SITE_LINKS = [
  {
    href: getArticleHref("about"),
    menuLabel: "About",
    label: "物理部について",
  },
  { href: "/articles", menuLabel: "記事一覧", label: "記事一覧" },
] as const;

export const siteNavLinkClassName =
  "rounded-xs underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4";

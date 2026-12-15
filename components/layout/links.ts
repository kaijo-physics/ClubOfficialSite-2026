import { SiGithub, SiInstagram, SiX, SiYoutube } from "react-icons/si";

import { ABOUT_URL, ARTICLE_LIST_URL } from "@/lib/articles/urls";

export const SITE_LINKS = [
  {
    href: ABOUT_URL,
    label: "物理部について",
  },
  { href: ARTICLE_LIST_URL, label: "記事一覧" },
] as const;

export const SOCIAL_LINKS = [
  {
    label: "X",
    href: "https://x.com/kaijo_physics",
    Icon: SiX,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/kaijo_physics/",
    Icon: SiInstagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/watch?v=JuJQAXy_El4",
    Icon: SiYoutube,
  },
  {
    label: "GitHub",
    href: "https://github.com/kaijo-physics",
    Icon: SiGithub,
  },
] as const;

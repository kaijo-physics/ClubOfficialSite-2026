import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
import SiInstagram from "@icons-pack/react-simple-icons/icons/SiInstagram";
import SiX from "@icons-pack/react-simple-icons/icons/SiX";
import SiYoutube from "@icons-pack/react-simple-icons/icons/SiYoutube";
import { getArticleHref } from "@/lib/articles/urls";

export const SITE_LINKS = [
  {
    href: getArticleHref("about"),
    label: "物理部について",
  },
  { href: "/articles", label: "記事一覧" },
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

export const siteNavLinkClassName =
  "rounded-xs underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4";

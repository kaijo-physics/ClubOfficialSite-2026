import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
import SiInstagram from "@icons-pack/react-simple-icons/icons/SiInstagram";
import SiX from "@icons-pack/react-simple-icons/icons/SiX";
import SiYoutube from "@icons-pack/react-simple-icons/icons/SiYoutube";
import Button from "@/components/ui/Button";

const socialLinks = [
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
];

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-2">
      {socialLinks.map(({ label, href, Icon }) => (
        <Button key={label} href={href} aria-label={label} variant="icon">
          <Icon size={18} className="fill-current" aria-hidden="true" />
        </Button>
      ))}
    </div>
  );
}

import Button from "@/components/ui/Button";
import { SOCIAL_LINKS } from "./navigation";

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-2">
      {SOCIAL_LINKS.map(({ label, href, Icon }) => (
        <Button key={label} href={href} aria-label={label} variant="icon">
          <Icon size={18} className="fill-current" aria-hidden="true" />
        </Button>
      ))}
    </div>
  );
}

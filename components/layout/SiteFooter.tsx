import Link from "next/link";
import Container from "@/components/ui/Container";
import SiteBrand from "./SiteBrand";
import SocialLinks from "./SocialLinks";
import { SITE_LINKS, siteNavLinkClassName } from "./navigation";

export default function SiteFooter() {
  return (
    <footer className="text-heading">
      <Container>
        <div className="border-line bg-surface rounded-t-3xl border-x border-t px-6 sm:px-12 pt-12 pb-4">
          <div className="flex flex-col items-start gap-y-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-6">
            <SiteBrand variant="footer" />
            <div className="flex flex-col items-start gap-x-4 gap-y-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <nav
                aria-label="フッター"
                className="text-body flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium sm:gap-x-6"
              >
                {SITE_LINKS.map(({ href, label }) => (
                  <Link key={href} href={href} className={siteNavLinkClassName}>
                    {label}
                  </Link>
                ))}
              </nav>
              <nav aria-label="SNS">
                <SocialLinks />
              </nav>
            </div>
          </div>
          <p className="border-line text-muted mt-6 border-t pt-4 text-left text-xs sm:mt-12">
            &copy; {new Date().getFullYear()} Kaijo Physics Club. All rights
            reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

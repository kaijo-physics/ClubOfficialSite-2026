import Link from "next/link";

import PageContainer from "@/components/ui/PageContainer";

import { SITE_LINKS } from "./links";
import SiteLogo from "./SiteLogo";
import SocialLinks from "./SocialLinks";

export default function SiteFooter() {
  return (
    <footer className="text-heading">
      <PageContainer>
        <div className="border-line bg-surface flex flex-col gap-6 rounded-t-3xl border-x border-t px-6 pt-12 pb-4 sm:gap-8 sm:px-8 md:px-12">
          <div className="flex flex-col items-start gap-y-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-6">
            <SiteLogo />
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <nav
                aria-label="フッター"
                className="text-body flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium sm:gap-x-6"
              >
                {SITE_LINKS.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="rounded-xs underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <nav aria-label="SNS">
                <SocialLinks />
              </nav>
            </div>
          </div>
          <p className="border-line text-muted border-t pt-4 text-left text-xs">
            &copy; {new Date().getFullYear()} Kaijo Physics Club. All rights
            reserved.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}

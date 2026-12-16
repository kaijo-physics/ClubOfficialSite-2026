import Link from "next/link";

import PageContainer from "@/components/ui/PageContainer";

import { SITE_LINKS } from "./links";
import SiteLogo from "./SiteLogo";
import SocialLinks from "./SocialLinks";

export default function SiteFooter() {
  return (
    <footer className="text-heading">
      <PageContainer>
        <div className="border-line sm:bg-surface @container flex flex-col gap-6 px-6 pt-12 pb-4 sm:gap-8 sm:rounded-t-3xl sm:border-x sm:border-t sm:px-8 md:px-12">
          <div className="grid items-center gap-x-3 gap-y-4 sm:gap-x-6 @[21rem]:grid-cols-[1fr_auto] @[35rem]:grid-cols-[1fr_auto_auto]">
            <SiteLogo />

            <nav
              aria-label="フッター"
              className="text-body col-span-full flex flex-wrap gap-x-4 gap-y-2 text-sm font-normal sm:gap-x-6 @[21rem]:col-span-1"
            >
              {SITE_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="link-underline rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <nav
              aria-label="SNS"
              className="sm:[&_a]:bg-surface [&_a]:bg-canvas @[21rem]:col-start-2 @[21rem]:row-span-2 @[21rem]:row-start-1 @[21rem]:self-end @[35rem]:col-start-3 @[35rem]:row-span-1 @[35rem]:self-center"
            >
              <SocialLinks />
            </nav>
          </div>
          <p className="border-line text-muted pt-4 text-left text-xs font-light sm:border-t">
            &copy; {new Date().getFullYear()} Kaijo Physics Club. All rights
            reserved.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}

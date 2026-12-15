import PageContainer from "@/components/ui/PageContainer";

import HeaderMenu from "./HeaderMenu";
import SiteLogo from "./SiteLogo";

export default function SiteHeader() {
  return (
    <header>
      <PageContainer className="flex items-center justify-between gap-4 py-4 sm:py-8">
        <SiteLogo />
        <HeaderMenu />
      </PageContainer>
    </header>
  );
}

import PageContainer from "@/components/ui/PageContainer";

import HeaderMenu from "./HeaderMenu";
import SiteLogo from "./SiteLogo";

export default function SiteHeader() {
  return (
    <header>
      <PageContainer className="flex items-center justify-between gap-4 px-2 py-6 sm:pb-12">
        <SiteLogo />
        <HeaderMenu />
      </PageContainer>
    </header>
  );
}

import Container from "@/components/ui/Container";
import HeaderMenu from "./HeaderMenu";
import SiteBrand from "./SiteBrand";

export default function SiteHeader() {
  return (
    <header>
      <Container className="flex items-center justify-between gap-4 py-4 sm:py-8">
        <SiteBrand />
        <HeaderMenu />
      </Container>
    </header>
  );
}

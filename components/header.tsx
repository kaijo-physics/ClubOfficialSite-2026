import Image from "next/image";
import icon from "@/public/物理部ロゴ.svg";
import Container from "@/components/Container";
export default function SiteHeader() {
  return (
    <header>
      <Container className="px-4 py-4">
        <a href="/" className="flex items-center gap-2">
          <Image src={icon} alt="物理部ロゴ" width={50} height={50}></Image>
          <div>
            <span className="-mb-1 block text-[12px]">海城中学高等学校</span>
            <span className="block text-[24px]">物理部</span>
          </div>
        </a>
      </Container>
    </header>
  );
}

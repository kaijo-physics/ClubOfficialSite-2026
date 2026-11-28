import Image from "next/image";
import icon from "@/public/物理部ロゴ.svg";
import Container from "@/components/Container";
export default function Header() {
  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-gray-100 border-b border-gray-200">
      <Container className="px-6 py-3">
        <a href="/" className="flex gap-2 items-center">
          <Image src={icon} alt="物理部ロゴ" width={50} height={50}></Image>
          <div>
            <span className="block text-[12px] -mb-1">海城中学高等学校</span>
            <span className="block text-[24px]">物理部</span>
          </div>
        </a>
      </Container>
    </header>
  );
}

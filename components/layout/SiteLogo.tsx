import Image from "next/image";
import Link from "next/link";

import icon from "@/public/物理部ロゴ.svg";

export default function SiteLogo() {
  return (
    <Link
      href="/"
      className="text-heading flex w-fit items-center gap-2 rounded-xs text-left focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <Image src={icon} alt="" width={50} height={50} className="shrink-0" />
      <div className="translate-y-0.75">
        <span className="-mb-1 block text-[12px]">海城中学高等学校</span>
        <span className="block text-[24px]">物理部</span>
      </div>
    </Link>
  );
}

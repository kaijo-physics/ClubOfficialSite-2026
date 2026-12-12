import Image from "next/image";
import Link from "next/link";
import icon from "@/public/物理部ロゴ.svg";
import monochromeIcon from "@/public/物理部ロゴ-白黒.svg";

export default function SiteBrand({
  variant = "header",
}: {
  variant?: "header" | "footer";
}) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      className={`text-heading flex w-fit items-center gap-2 rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 ${isFooter ? "text-left" : ""}`}
    >
      <Image
        src={isFooter ? monochromeIcon : icon}
        alt=""
        width={50}
        height={50}
        className="shrink-0"
      />
      <div>
        <span className="-mb-1 block text-[12px]">海城中学高等学校</span>
        <span className="block text-[24px]">物理部</span>
      </div>
    </Link>
  );
}

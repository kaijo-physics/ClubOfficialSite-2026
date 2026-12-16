// OGP画像撮影用のページです。開発環境でのみアクセス可能です。

import Image from "next/image";
import { notFound } from "next/navigation";

import icon from "@/public/物理部ロゴ.svg";

import "./preview.css";

export const metadata = {
  title: "OGP画像プレビュー",
  robots: { index: false, follow: false },
};

export default function OgpPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <div className="grid min-h-dvh place-items-center bg-slate-200">
      <div
        id="ogp-preview"
        className="bg-grid bg-canvas grid h-[630px] w-[1200px] place-items-center"
        style={{
          backgroundSize: "100px 100px",
          backgroundPosition: "center calc(50% - 1.5px)",
          backgroundImage: `
            linear-gradient(to right, var(--grid-line) 3px, transparent 3px),
            linear-gradient(to bottom, var(--grid-line) 3px, transparent 3px)
          `,
        }}
      >
        <div className="text-heading flex w-[600px] items-center justify-center gap-[30px] text-[90px]">
          <Image
            src={icon}
            alt=""
            width={1000}
            height={1000}
            className="h-auto w-[187.5px] shrink-0"
            preload
          />
          <div className="translate-y-[11.25px] leading-[1.5] whitespace-nowrap">
            <span className="-mb-[15px] block text-[45px]">
              海城中学高等学校
            </span>
            <span className="block">物理部</span>
          </div>
        </div>
      </div>
    </div>
  );
}

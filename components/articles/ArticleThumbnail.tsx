"use client";

import Image from "next/image";
import { useState } from "react";

type ArticleThumbnailProps = {
  src?: string;
  className?: string;
};

export default function ArticleThumbnail({
  src,
  className = "",
}: ArticleThumbnailProps) {
  const [failedUrl, setFailedUrl] = useState<string>();

  // 画像がない記事も同じ縦横比にして、隣の記事とタイトルの位置を揃える。
  return (
    <div
      className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md ${className}`}
    >
      {src && src !== failedUrl ? (
        <Image
          src={src}
          unoptimized={process.env.NODE_ENV === "development"}
          alt=""
          width={400}
          height={300}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          onError={() => setFailedUrl(src)}
        />
      ) : (
        <span className="bg-surface-tinted text-muted grid size-full place-items-center text-xs">
          No Image
        </span>
      )}
    </div>
  );
}

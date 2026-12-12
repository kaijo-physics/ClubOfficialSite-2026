"use client";

import Image from "next/image";
import { useState } from "react";

export default function ArticleThumbnail({ src }: { src?: string }) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || src === failedSrc) {
    return (
      <div className="bg-surface-tinted text-muted flex w-full items-center justify-center self-stretch rounded-md text-center text-xs">
        No Image
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt=""
      width={400}
      height={300}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
      onError={() => setFailedSrc(src)}
    />
  );
}

import Image from "next/image";
import { Suspense } from "react";

import { getLinkPreview } from "@/lib/articles/link-preview";

export default function LinkPreview({ url }: { url: URL }) {
  const videoId = getYouTubeVideoId(url);
  if (videoId) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube 動画"
        className="not-prose my-6 block aspect-video min-h-50 w-full max-w-full"
        loading="lazy"
        allow="encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <Suspense fallback={<LinkCard url={url} />}>
      <LinkCardWithPreview url={url} />
    </Suspense>
  );
}

function getYouTubeVideoId(url: URL): string | undefined {
  let videoId: string | null | undefined;
  if (url.hostname === "youtu.be") {
    videoId = url.pathname.slice(1);
  } else if (
    [
      "youtube.com",
      "www.youtube.com",
      "m.youtube.com",
      "www.youtube-nocookie.com",
    ].includes(url.hostname)
  ) {
    videoId =
      url.pathname === "/watch"
        ? url.searchParams.get("v")
        : /^\/(?:shorts|live|embed)\/([\w-]+)\/?$/.exec(url.pathname)?.[1];
  }

  return videoId && /^[\w-]{11}$/.test(videoId) ? videoId : undefined;
}

function LinkCard({
  url,
  title,
  image,
}: {
  url: URL;
  title?: string;
  image?: string;
}) {
  return (
    <a
      href={url.href}
      target="_blank"
      rel="noopener noreferrer"
      className="not-prose border-line bg-surface hover:bg-surface-muted focus-visible:bg-surface-muted active:bg-surface-muted my-6 flex h-28 w-full overflow-hidden rounded-md border transition-colors"
    >
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-4 py-2">
        <span className="text-heading line-clamp-2 font-medium">
          {title || url.href}
        </span>
        <span className="text-muted truncate text-xs">{url.hostname}</span>
      </div>

      {image && (
        <Image
          unoptimized
          width={200}
          height={110}
          src={image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="border-line h-full w-auto shrink-0 border-l object-cover"
        />
      )}
    </a>
  );
}

async function LinkCardWithPreview({ url }: { url: URL }) {
  // 同じページ内のリンクはプレビューのキャッシュを共有する。
  const page = new URL(url);
  page.hash = "";
  const { title, image } = await getLinkPreview(page.href);
  return <LinkCard url={url} title={title} image={image} />;
}

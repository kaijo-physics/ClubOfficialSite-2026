"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { getArticleUrl } from "@/lib/articles/urls";

export type HeroSlide = { src: string; slug: string; title: string };

// ヒーローに表示しない記事ID
const EXCLUDED_SLUGS = ["about"];

const SLIDE_MS = 5000;
const LOAD_TIMEOUT_MS = 20000;

function shuffle(images: HeroSlide[]) {
  const order = [...images];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const last = order[i]!;
    order[i] = order[j]!;
    order[j] = last;
  }
  return order;
}

export default function HeroSlideshow({ images: candidates }: { images: HeroSlide[] }) {
  const images = useMemo(() => {
    const unique = new Map<string, HeroSlide>();
    for (const image of candidates) {
      if (EXCLUDED_SLUGS.includes(image.slug) || unique.has(image.src)) continue;
      unique.set(image.src, image);
    }
    return [...unique.values()];
  }, [candidates]);

  const [current, setCurrent] = useState(images[0]);
  const [previous, setPrevious] = useState<HeroSlide>();
  const [next, setNext] = useState(images[1]);
  const loaded = useRef(new Set<string>());

  useEffect(() => {
    if (images.length < 2) return;

    const order = shuffle(images);
    let position = 0;
    let waitingMs = 0;
    let visible = images[0];
    const frame = requestAnimationFrame(() => {
      visible = order[0];
      setPrevious(undefined);
      setCurrent(visible);
      setNext(order[1]);
    });

    const timer = setInterval(() => {
      const nextPosition = (position + 1) % order.length;
      const candidate = order[nextPosition];
      if (!candidate) return;

      // 通信が遅いときも先読みを途中で切らない。応答がなければ次の写真に進む。
      const ready = loaded.current.has(candidate.src);
      waitingMs += SLIDE_MS;
      if (!ready && waitingMs < LOAD_TIMEOUT_MS) return;

      waitingMs = 0;
      position = nextPosition;
      if (ready && candidate.src !== visible?.src) {
        setPrevious(visible);
        visible = candidate;
        setCurrent(candidate);
      }
      setNext(order[(position + 1) % order.length]);
    }, SLIDE_MS);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, [images]);

  if (!current)
    return <div className="bg-surface-tinted aspect-[4/3] rounded-3xl" />;

  // 再描画でオブジェクトが変わっても、同じ画像は1枚だけ表示する。
  const slides = new Map<string, HeroSlide>();
  for (const slide of [next, previous, current]) {
    if (slide) slides.set(slide.src, slide);
  }

  return (
    <Link
      href={getArticleUrl(current.slug)}
      className="bg-surface-tinted border-line relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {[...slides.values()].map((slide) => (
        <span
          key={slide.src}
          aria-hidden={slide.src !== current.src}
          className={`absolute inset-0 ${slide.src === current.src ? "motion-safe:animate-hero-fade z-10" : slide.src === previous?.src ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={slide.src}
            unoptimized={process.env.NODE_ENV === "development"}
            alt=""
            fill
            loading="eager"
            onLoad={() => loaded.current.add(slide.src)}
            onError={() => loaded.current.delete(slide.src)}
            sizes="(min-width: 64rem) 488px, (min-width: 860px) calc(50vw - 1.5rem), (min-width: 40rem) calc(100vw - 3rem), calc(100vw - 1rem)"
            className="object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-black/80 px-4 pt-10 pb-3 text-xs font-medium wrap-anywhere text-white">
            {slide.title}
          </span>
        </span>
      ))}
    </Link>
  );
}

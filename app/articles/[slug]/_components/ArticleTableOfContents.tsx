"use client";

import { useEffect, useRef, useState } from "react";

const wideViewport = "(min-width: 1440px)";
const readingOffset = 112;

type HeadingLink = {
  id: string;
  label: string;
  level: number;
};

export default function ArticleTableOfContents({ bodyId }: { bodyId: string }) {
  const [links, setLinks] = useState<HeadingLink[]>([]);
  const [activeId, setActiveId] = useState<string>();
  const list = useRef<HTMLElement>(null);

  useEffect(() => {
    const body = document.getElementById(bodyId);
    if (!body) return;

    const headings = Array.from(
      body.querySelectorAll<HTMLElement>("[data-article-heading]"),
    );
    if (headings.length === 0) return;

    const viewport = window.matchMedia(wideViewport);
    let frame = 0;

    function updateActiveHeading() {
      frame = 0;
      let active: HTMLElement | undefined;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > readingOffset) break;
        active = heading;
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
      ) {
        active = headings.at(-1);
      }
      setActiveId(active?.id);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveHeading);
    }

    const observer = new ResizeObserver(scheduleUpdate);

    function stopTracking() {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      frame = 0;
    }

    function syncViewport() {
      stopTracking();
      if (!viewport.matches || !body) return;

      setLinks(
        headings.map((heading) => ({
          id: heading.id,
          label: heading.innerText.trim(),
          level: Number(heading.tagName.slice(1)),
        })),
      );
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate);
      observer.observe(body);
      scheduleUpdate();
    }

    syncViewport();
    viewport.addEventListener("change", syncViewport);
    return () => {
      stopTracking();
      viewport.removeEventListener("change", syncViewport);
    };
  }, [bodyId]);

  useEffect(() => {
    const nav = list.current;
    const active = nav?.querySelector('[aria-current="location"]');
    if (!nav || !active) return;

    const bounds = nav.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.top < bounds.top) nav.scrollTop += item.top - bounds.top;
    if (item.bottom > bounds.bottom)
      nav.scrollTop += item.bottom - bounds.bottom;
  }, [activeId]);

  if (links.length === 0) return null;

  const baseLevel = Math.min(...links.map(({ level }) => level));

  return (
    <aside className="absolute inset-y-0 left-full ml-6 hidden w-52 min-[1440px]:block">
      <div className="border-line sticky top-8 border-l pl-4">
        <h2
          id="article-toc-heading"
          className="text-heading mb-3 text-sm font-bold"
        >
          目次
        </h2>
        <nav
          ref={list}
          aria-labelledby="article-toc-heading"
          className="max-h-[calc(100dvh-6rem)] overflow-y-auto"
        >
          <ul className="space-y-1">
            {links.map(({ id, label, level }) => (
              <li
                key={id}
                style={{
                  paddingInlineStart: `${Math.min(level - baseLevel, 3) * 0.75}rem`,
                }}
              >
                <a
                  href={`#${id}`}
                  aria-current={activeId === id ? "location" : undefined}
                  className="text-muted hover:text-heading aria-[current=location]:bg-surface-tinted aria-[current=location]:text-heading block rounded-md px-2 py-1.5 text-sm leading-snug wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=location]:font-semibold"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

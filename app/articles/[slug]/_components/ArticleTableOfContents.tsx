"use client";

import { useEffect, useRef, useState } from "react";

const wideViewport = "(min-width: 1300px)";
const readingOffset = 112;

type HeadingLink = {
  id: string;
  label: string;
  level: number;
};

export default function ArticleTableOfContents({
  bodyId,
  headerId,
}: {
  bodyId: string;
  headerId: string;
}) {
  const [links, setLinks] = useState<HeadingLink[]>([]);
  const [activeId, setActiveId] = useState<string>();
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const list = useRef<HTMLElement>(null);

  useEffect(() => {
    const body = document.getElementById(bodyId);
    const header = document.getElementById(headerId);
    const article = header?.closest("article");
    if (!body || !header || !article) return;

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

    const alignToArticle = () => {
      const top =
        article.offsetTop +
        header.getBoundingClientRect().bottom -
        article.getBoundingClientRect().top;
      setPosition({ top, left: article.offsetLeft + article.offsetWidth });
    };
    const observer = new ResizeObserver(() => {
      alignToArticle();
      scheduleUpdate();
    });

    function stopTracking() {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      frame = 0;
    }

    const syncViewport = () => {
      stopTracking();
      if (!viewport.matches) return;

      alignToArticle();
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
      observer.observe(header);
      observer.observe(article);
      scheduleUpdate();
    };

    syncViewport();
    viewport.addEventListener("change", syncViewport);
    return () => {
      stopTracking();
      viewport.removeEventListener("change", syncViewport);
    };
  }, [bodyId, headerId]);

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
    <aside
      className="absolute bottom-0 hidden w-56 pl-8 min-[1300px]:block"
      style={position}
    >
      <nav
        ref={list}
        aria-label="目次"
        className="sticky top-8 max-h-[calc(100dvh-6rem)] overflow-y-auto"
      >
        <ul className="flex flex-col gap-1">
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
                className="text-muted hover:text-heading aria-[current=location]:bg-surface-tinted aria-[current=location]:text-heading block rounded-md px-2 py-1.5 text-sm leading-snug wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

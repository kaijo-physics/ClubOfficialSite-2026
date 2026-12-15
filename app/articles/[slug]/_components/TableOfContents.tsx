"use client";

import { useEffect, useRef, useState } from "react";

const WIDE_SCREEN_QUERY = "(min-width: 1280px)";
const HEADING_OFFSET_PX = 112;

type HeadingLink = {
  id: string;
  label: string;
  level: number;
};

export default function TableOfContents({
  bodyId,
  headerId,
}: {
  bodyId: string;
  headerId: string;
}) {
  const [headingLinks, setHeadingLinks] = useState<HeadingLink[]>([]);
  const [currentHeadingId, setCurrentHeadingId] = useState<string>();
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const articleBody = document.getElementById(bodyId);
    const articleHeader = document.getElementById(headerId);
    const article = articleHeader?.closest("article");
    if (!articleBody || !articleHeader || !article) {
      return;
    }

    const headings = Array.from(
      articleBody.querySelectorAll<HTMLElement>("[data-article-heading]"),
    );
    if (headings.length === 0) {
      return;
    }

    const wideScreen = window.matchMedia(WIDE_SCREEN_QUERY);
    let animationFrameId = 0;

    function updateCurrentHeading() {
      animationFrameId = 0;
      setCurrentHeadingId(getCurrentHeadingId(headings));
    }

    function scheduleHeadingUpdate() {
      if (!animationFrameId) {
        animationFrameId = window.requestAnimationFrame(updateCurrentHeading);
      }
    }

    const positionTableOfContents = () => {
      const top =
        article.offsetTop +
        articleHeader.getBoundingClientRect().bottom -
        article.getBoundingClientRect().top;
      setPosition({ top, left: article.offsetLeft + article.offsetWidth });
    };
    const resizeObserver = new ResizeObserver(() => {
      positionTableOfContents();
      scheduleHeadingUpdate();
    });

    function stopWatchingArticle() {
      window.removeEventListener("scroll", scheduleHeadingUpdate);
      window.removeEventListener("resize", scheduleHeadingUpdate);
      resizeObserver.disconnect();
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    }

    const updateForScreenSize = () => {
      stopWatchingArticle();
      if (!wideScreen.matches) {
        setHeadingLinks([]);
        return;
      }

      positionTableOfContents();
      setHeadingLinks(
        headings.map((heading) => ({
          id: heading.id,
          label: heading.innerText.trim(),
          level: Number(heading.tagName.slice(1)),
        })),
      );

      window.addEventListener("scroll", scheduleHeadingUpdate, {
        passive: true,
      });
      window.addEventListener("resize", scheduleHeadingUpdate);
      resizeObserver.observe(articleBody);
      resizeObserver.observe(articleHeader);
      resizeObserver.observe(article);
      scheduleHeadingUpdate();
    };

    updateForScreenSize();
    wideScreen.addEventListener("change", updateForScreenSize);
    return () => {
      stopWatchingArticle();
      wideScreen.removeEventListener("change", updateForScreenSize);
    };
  }, [bodyId, headerId]);

  useEffect(() => {
    const menu = menuRef.current;
    const currentLink = menu?.querySelector('[aria-current="location"]');
    if (!menu || !currentLink) {
      return;
    }

    const menuBounds = menu.getBoundingClientRect();
    const linkBounds = currentLink.getBoundingClientRect();
    if (linkBounds.top < menuBounds.top) {
      menu.scrollTop += linkBounds.top - menuBounds.top;
    }
    if (linkBounds.bottom > menuBounds.bottom) {
      menu.scrollTop += linkBounds.bottom - menuBounds.bottom;
    }
  }, [currentHeadingId, headingLinks]);

  if (headingLinks.length === 0) {
    return null;
  }

  const topHeadingLevel = Math.min(...headingLinks.map(({ level }) => level));

  return (
    <aside className="absolute bottom-0 w-60 pl-8" style={position}>
      <nav
        ref={menuRef}
        aria-label="目次"
        className="sticky top-8 max-h-[calc(100dvh-6rem)] overflow-y-auto"
      >
        <ul className="flex flex-col gap-1">
          {headingLinks.map(({ id, label, level }) => (
            <li
              key={id}
              style={{
                paddingInlineStart: `${Math.min(level - topHeadingLevel, 3) * 0.75}rem`,
              }}
            >
              <a
                href={`#${id}`}
                aria-current={currentHeadingId === id ? "location" : undefined}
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

function getCurrentHeadingId(headings: HTMLElement[]) {
  const screenBottom = window.scrollY + window.innerHeight;
  const isAtPageEnd = screenBottom >= document.documentElement.scrollHeight - 2;
  if (window.scrollY > 0 && isAtPageEnd) {
    return headings.at(-1)?.id;
  }

  let currentHeadingId: string | undefined;
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top > HEADING_OFFSET_PX) {
      break;
    }
    currentHeadingId = heading.id;
  }
  return currentHeadingId;
}

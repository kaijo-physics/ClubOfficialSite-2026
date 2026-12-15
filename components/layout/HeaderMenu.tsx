"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import {
  LuArrowUpRight as ArrowUpRight,
  LuMenu as Menu,
  LuX as X,
} from "react-icons/lu";

import { iconButtonClassName } from "@/components/ui/Button";

import { SITE_LINKS } from "./links";
import SocialLinks from "./SocialLinks";

export default function HeaderMenu() {
  const menuId = useId();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const menuButtonRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeMenuIfOutside(event: Event) {
      const menu = menuRef.current;
      if (menu?.open && !event.composedPath().includes(menu)) {
        menu.open = false;
      }
    }

    document.addEventListener("pointerdown", closeMenuIfOutside);
    document.addEventListener("focusin", closeMenuIfOutside);
    return () => {
      document.removeEventListener("pointerdown", closeMenuIfOutside);
      document.removeEventListener("focusin", closeMenuIfOutside);
    };
  }, []);

  return (
    <details
      ref={menuRef}
      className="group relative z-20 shrink-0 select-none"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          menuButtonRef.current?.focus();
        }
      }}
    >
      <summary
        ref={menuButtonRef}
        className={`${iconButtonClassName} text-heading group-open:bg-surface-muted relative z-10 cursor-pointer touch-manipulation list-none [&::-webkit-details-marker]:hidden`}
        aria-label="メニュー"
        aria-controls={menuId}
      >
        <Menu size={22} className="group-open:hidden" aria-hidden="true" />
        <X size={22} className="hidden group-open:block" aria-hidden="true" />
      </summary>

      <nav
        id={menuId}
        aria-label="メインメニュー"
        className="border-line bg-surface text-heading motion-safe:group-open:animate-header-menu absolute -top-2 -right-2 flex w-max max-w-[calc(100vw-1rem)] flex-col gap-3 rounded-3xl border px-5 pt-14 pb-5 shadow-sm sm:px-6 sm:pb-6"
      >
        <ul>
          {SITE_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onNavigate={() => {
                  if (menuRef.current) {
                    menuRef.current.open = false;
                  }
                }}
                className="hover:bg-surface-muted flex items-center justify-between gap-6 rounded-lg p-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {label}
                <ArrowUpRight
                  className="text-muted shrink-0"
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
        <div
          role="group"
          aria-label="SNS"
          className="border-line border-t pt-4"
        >
          <SocialLinks />
        </div>
      </nav>
    </details>
  );
}

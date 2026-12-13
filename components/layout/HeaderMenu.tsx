"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import SocialLinks from "./SocialLinks";
import { iconButtonClassName } from "@/components/ui/Button";
import { SITE_LINKS } from "./navigation";
import styles from "./HeaderMenu.module.css";

export default function HeaderMenu() {
  const menuId = useId();
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeFromOutside(event: Event) {
      const currentMenu = menu.current;
      if (currentMenu?.open && !event.composedPath().includes(currentMenu)) {
        currentMenu.open = false;
      }
    }

    document.addEventListener("pointerdown", closeFromOutside);
    document.addEventListener("focusin", closeFromOutside);
    return () => {
      document.removeEventListener("pointerdown", closeFromOutside);
      document.removeEventListener("focusin", closeFromOutside);
    };
  }, []);

  return (
    <details
      ref={menu}
      className={`${styles.menu} group relative z-20 shrink-0`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          toggle.current?.focus();
        }
      }}
    >
      <summary
        ref={toggle}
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
        className={`${styles.panel} border-line bg-surface text-heading absolute -top-2 -right-2 w-max max-w-[calc(100vw-1rem)] rounded-3xl border px-5 pt-14 pb-5 shadow-xl sm:px-6 sm:pb-6`}
      >
        <ul className="text-left text-lg font-bold">
          {SITE_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onNavigate={() => {
                  if (menu.current) menu.current.open = false;
                }}
                className="hover:bg-surface-muted flex items-center justify-between gap-6 rounded-lg px-3 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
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
          className="border-line mt-3 border-t pt-4"
        >
          <SocialLinks />
        </div>
      </nav>
    </details>
  );
}

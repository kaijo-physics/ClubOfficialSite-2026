"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import SocialLinks from "./SocialLinks";
import { iconButtonClassName } from "@/components/ui/Button";
import { SITE_LINKS, siteNavLinkClassName } from "./navigation";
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
        className={`${iconButtonClassName} text-heading relative z-10 cursor-pointer touch-manipulation list-none [&::-webkit-details-marker]:hidden`}
        aria-label="メニュー"
        aria-controls={menuId}
      >
        <Menu size={22} className="group-open:hidden" aria-hidden="true" />
        <X size={22} className="hidden group-open:block" aria-hidden="true" />
      </summary>

      <nav
        id={menuId}
        aria-label="メインメニュー"
        className={`${styles.dark} ${styles.panel} border-line bg-surface text-heading absolute -top-2 right-0 w-max max-w-[calc(100vw-1rem)] rounded-3xl border p-6 sm:-right-2 sm:px-12 sm:py-16`}
      >
        <ul className="flex flex-col items-start gap-4 text-left text-2xl font-bold sm:text-3xl">
          {SITE_LINKS.map(({ href, menuLabel }) => (
            <li key={href} className="first:pr-12">
              <Link
                href={href}
                onNavigate={() => {
                  if (menu.current) menu.current.open = false;
                }}
                className={siteNavLinkClassName}
              >
                {menuLabel}
              </Link>
            </li>
          ))}
        </ul>
        <div
          role="group"
          aria-label="SNS"
          className="border-line mt-6 border-t pt-6"
        >
          <SocialLinks />
        </div>
      </nav>
    </details>
  );
}

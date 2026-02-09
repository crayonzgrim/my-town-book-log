"use client";

import { useTranslations } from "next-intl";
import { BookOpenIcon } from "./icons";
import { LanguageSelector } from "./LanguageSelector";
import { Link, usePathname } from "../i18n/navigation";

const NAV_KEYS = [
  { key: "home", href: "/home" },
  { key: "myBooks", href: "/my-books" },
  { key: "bookLists", href: "/book-lists" },
  { key: "groups", href: "/groups" },
  { key: "search", href: "/search" },
] as const;

export function Header() {
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-50 border-b border-border-light bg-base-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/home" className="flex items-center gap-2">
          <BookOpenIcon className="h-6 w-6 text-text-primary" />
          <span className="text-lg font-bold text-text-primary">Book Log</span>
        </Link>

        {/* Navigation - desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_KEYS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-text-secondary"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <LanguageSelector />
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
            J
          </div>
          <span className="hidden text-sm font-medium text-text-primary sm:block">
            John Doe
          </span>
        </div>
      </div>
    </header>
  );
}

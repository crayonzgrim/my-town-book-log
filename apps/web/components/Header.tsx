"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenIcon } from "./icons";

const NAV_ITEMS = [
  { label: "Home", href: "/home" },
  { label: "My Books", href: "/my-books" },
  { label: "Book Lists", href: "/book-lists" },
  { label: "Search", href: "/search" },
] as const;

export function Header() {
  const pathname = usePathname();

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
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-text-secondary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="flex items-center gap-3">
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

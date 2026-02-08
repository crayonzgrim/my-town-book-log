"use client";

import { useTranslations } from "next-intl";
import { BookCheckIcon, ChevronRightIcon } from "./icons";
import { Link } from "../i18n/navigation";

interface BookCategory {
  id: string;
  labelKey: string;
  href: string;
  count: number;
}

const MOCK_CATEGORIES: BookCategory[] = [
  { id: "read", labelKey: "readBooks", href: "/my-books/read", count: 3 },
  { id: "dnf", labelKey: "dnf", href: "/my-books/dnf", count: 2 },
  { id: "stopped", labelKey: "stopRead", href: "/my-books/stopped", count: 1 },
];

function MiniBookPlaceholder() {
  return (
    <div className="h-12 w-9 rounded border border-border bg-base sm:h-14 sm:w-10" />
  );
}

export function MyBooksSection() {
  const t = useTranslations("home");

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-text-primary">{t("myBooks")}</h2>

      <div className="space-y-3">
        {MOCK_CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="flex items-center gap-4 rounded-xl border border-border bg-base-white p-4 transition-colors hover:border-primary/30 sm:p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-base">
              <BookCheckIcon className="h-5 w-5 text-text-secondary" />
            </div>

            <span className="flex-1 text-sm font-semibold text-text-primary sm:text-base">
              {t(category.labelKey)}
            </span>

            <div className="hidden gap-2 sm:flex">
              {Array.from({ length: Math.min(category.count, 3) }).map(
                (_, i) => (
                  <MiniBookPlaceholder key={i} />
                )
              )}
            </div>

            <ChevronRightIcon className="h-5 w-5 shrink-0 text-text-tertiary" />
          </Link>
        ))}
      </div>
    </section>
  );
}

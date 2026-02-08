import Link from "next/link";
import { BookCheckIcon, ChevronRightIcon } from "./icons";

interface BookCategory {
  id: string;
  label: string;
  href: string;
  count: number;
}

const MOCK_CATEGORIES: BookCategory[] = [
  { id: "read", label: "Read Books", href: "/my-books/read", count: 3 },
  { id: "dnf", label: "Did Not Finish (DNF)", href: "/my-books/dnf", count: 2 },
  { id: "stopped", label: "Stop Read", href: "/my-books/stopped", count: 1 },
];

function MiniBookPlaceholder() {
  return (
    <div className="h-12 w-9 rounded border border-border bg-base sm:h-14 sm:w-10" />
  );
}

export function MyBooksSection() {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-text-primary">My Books</h2>

      <div className="space-y-3">
        {MOCK_CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="flex items-center gap-4 rounded-xl border border-border bg-base-white p-4 transition-colors hover:border-primary/30 sm:p-5"
          >
            {/* Icon */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-base">
              <BookCheckIcon className="h-5 w-5 text-text-secondary" />
            </div>

            {/* Label */}
            <span className="flex-1 text-sm font-semibold text-text-primary sm:text-base">
              {category.label}
            </span>

            {/* Mini Book Covers */}
            <div className="hidden gap-2 sm:flex">
              {Array.from({ length: Math.min(category.count, 3) }).map(
                (_, i) => (
                  <MiniBookPlaceholder key={i} />
                )
              )}
            </div>

            {/* Chevron */}
            <ChevronRightIcon className="h-5 w-5 shrink-0 text-text-tertiary" />
          </Link>
        ))}
      </div>
    </section>
  );
}

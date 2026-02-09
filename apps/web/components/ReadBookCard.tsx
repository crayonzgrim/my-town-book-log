"use client";

import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";

export interface ReadBook {
  id: string;
  title: string;
  author: string;
  rating: number;
  completedAt: string;
}

interface ReadBookCardProps {
  book: ReadBook;
  onClick?: () => void;
}

export function ReadBookCard({ book, onClick }: ReadBookCardProps) {
  const t = useTranslations("myBooks");

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") onClick(); } : undefined}
      className={`flex gap-4 rounded-xl border border-border bg-base-white p-4 sm:p-5${onClick ? " cursor-pointer transition-colors hover:border-primary/30" : ""}`}
    >
      <BookCoverPlaceholder className="h-24 w-18 shrink-0 sm:h-28 sm:w-20" />

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
        <h3 className="truncate text-base font-semibold text-text-primary">
          {book.title}
        </h3>
        <p className="truncate text-sm text-text-secondary">{book.author}</p>
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 text-text-tertiary" />
          <span className="text-sm font-medium text-text-primary">
            {t("rating", { rating: book.rating })}
          </span>
        </div>
        <p className="text-xs text-text-tertiary">
          {t("completedAt", { date: book.completedAt })}
        </p>
      </div>
    </div>
  );
}

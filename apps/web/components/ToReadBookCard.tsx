"use client";

import { useTranslations } from "next-intl";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";

export interface ToReadBook {
  id: string;
  title: string;
  author: string;
  registeredAt: string;
}

interface ToReadBookCardProps {
  book: ToReadBook;
}

export function ToReadBookCard({ book }: ToReadBookCardProps) {
  const t = useTranslations();

  return (
    <div className="flex gap-4 rounded-xl border border-border bg-base-white p-4 sm:p-5">
      <BookCoverPlaceholder className="h-28 w-20 shrink-0 sm:h-32 sm:w-24" />

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
        <h3 className="truncate text-base font-semibold text-text-primary">
          {book.title}
        </h3>
        <p className="truncate text-sm text-text-secondary">{book.author}</p>
        <p className="text-xs text-text-tertiary">
          {t("common.registeredAt", { date: book.registeredAt })}
        </p>
      </div>
    </div>
  );
}

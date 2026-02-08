"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";
import { UpdateProgressDialog } from "./UpdateProgressDialog";

interface ReadingBook {
  id: string;
  title: string;
  author: string;
  currentPage: number;
  totalPages: number;
  startedAt: string;
}

interface ReadingBookCardProps {
  book: ReadingBook;
}

export function ReadingBookCard({ book }: ReadingBookCardProps) {
  const t = useTranslations();
  const [dialogOpen, setDialogOpen] = useState(false);
  const progress = Math.round((book.currentPage / book.totalPages) * 100);

  return (
    <>
      <div className="rounded-xl border border-border bg-base-white p-4 sm:p-6">
        <div className="flex gap-4 sm:gap-6">
          <BookCoverPlaceholder className="h-32 w-24 shrink-0 sm:h-36 sm:w-26" />

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-text-primary sm:text-lg">
                {book.title}
              </h3>
              <p className="text-sm text-text-secondary">{book.author}</p>
            </div>

            <div className="space-y-1.5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-border-light">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-text-secondary">
                {t("home.progress", {
                  percent: progress,
                  current: book.currentPage,
                  total: book.totalPages,
                })}
              </p>
              <p className="text-xs text-text-tertiary">
                {t("common.startedAt", { date: book.startedAt })}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
            >
              {t("home.updateProgress")}
            </button>
          </div>
        </div>
      </div>

      <UpdateProgressDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        book={book}
      />
    </>
  );
}

export type { ReadingBook };

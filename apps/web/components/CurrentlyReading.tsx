"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";
import { SectionHeader } from "./SectionHeader";
import { UpdateProgressDialog } from "./UpdateProgressDialog";
import type { ReadingBook } from "./ReadingBookCard";

const MOCK_CURRENT_BOOK: ReadingBook = {
  id: "1",
  title: "책 제목을 입력하세요",
  author: "저자명",
  currentPage: 180,
  totalPages: 400,
  startedAt: "2024.01.15",
};

export function CurrentlyReading() {
  const t = useTranslations("home");
  const [dialogOpen, setDialogOpen] = useState(false);
  const book = MOCK_CURRENT_BOOK;
  const progress = Math.round((book.currentPage / book.totalPages) * 100);

  return (
    <>
      <section className="space-y-4">
        <SectionHeader
          title={t("currentlyReading")}
          moreHref="/home/currently-reading"
        />

        <div className="rounded-xl border border-border bg-base-white p-4 sm:p-6">
          <div className="flex gap-4 sm:gap-6">
            <BookCoverPlaceholder className="h-32 w-24 shrink-0 sm:h-40 sm:w-28" />

            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-text-primary sm:text-lg">
                  {book.title}
                </h3>
                <p className="text-sm text-text-secondary">{book.author}</p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-border-light">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-sm text-text-secondary">
                    {t("progress", {
                      percent: progress,
                      current: book.currentPage,
                      total: book.totalPages,
                    })}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setDialogOpen(true)}
                  className="w-fit rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
                >
                  {t("updateProgress")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <UpdateProgressDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        book={book}
      />
    </>
  );
}

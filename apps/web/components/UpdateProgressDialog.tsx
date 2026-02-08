"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Dialog } from "./Dialog";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";
import type { ReadingBook } from "./ReadingBookCard";

type ReadingStatus = "reading" | "complete" | "stopped" | "dnf";

interface UpdateProgressDialogProps {
  open: boolean;
  onClose: () => void;
  book: ReadingBook;
}

const PAGE_INCREMENTS = [10, 25, 50, 100];

export function UpdateProgressDialog({
  open,
  onClose,
  book,
}: UpdateProgressDialogProps) {
  const t = useTranslations();
  const [currentPage, setCurrentPage] = useState(book.currentPage);
  const [status, setStatus] = useState<ReadingStatus>("reading");

  const progress = Math.min(
    Math.round((currentPage / book.totalPages) * 100),
    100
  );

  function handlePageChange(value: string) {
    const num = parseInt(value, 10);
    if (isNaN(num)) {
      setCurrentPage(0);
      return;
    }
    setCurrentPage(Math.min(Math.max(0, num), book.totalPages));
  }

  function addPages(count: number) {
    setCurrentPage((prev) => Math.min(prev + count, book.totalPages));
  }

  function markComplete() {
    setCurrentPage(book.totalPages);
    setStatus("complete");
  }

  function handleSave() {
    // TODO: API 연동
    onClose();
  }

  const STATUS_OPTIONS: { key: ReadingStatus; label: string; color: string }[] =
    [
      {
        key: "reading",
        label: t("progressDialog.statusReading"),
        color: "text-blue-500",
      },
      {
        key: "complete",
        label: t("progressDialog.statusComplete"),
        color: "text-primary",
      },
      {
        key: "stopped",
        label: t("progressDialog.statusStopped"),
        color: "text-accent",
      },
      {
        key: "dnf",
        label: t("progressDialog.statusDnf"),
        color: "text-red-500",
      },
    ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t("home.updateProgress")}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border px-5 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-base"
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            {t("common.save")}
          </button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Book Info */}
        <div className="flex items-center gap-3">
          <BookCoverPlaceholder className="h-14 w-10 shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-text-primary">
              {book.title}
            </p>
            <p className="truncate text-xs text-text-secondary">
              {book.author}
            </p>
          </div>
        </div>

        {/* Current Page Input */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-text-primary">
            {t("progressDialog.currentPage")}
          </label>

          <div className="flex items-baseline gap-2">
            <input
              type="number"
              value={currentPage}
              onChange={(e) => handlePageChange(e.target.value)}
              min={0}
              max={book.totalPages}
              className="w-20 rounded-lg border border-border bg-base-white px-3 py-2 text-center text-base font-medium text-text-primary outline-none transition-colors focus:border-primary"
            />
            <span className="text-sm text-text-secondary">
              / {t("progressDialog.totalPages", { total: book.totalPages })}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-border-light">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm font-medium text-primary">
              {t("progressDialog.percentComplete", { percent: progress })}
            </p>
          </div>

          {/* Quick Add Buttons */}
          <div className="flex flex-wrap gap-2">
            {PAGE_INCREMENTS.map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => addPages(count)}
                className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
              >
                {t("progressDialog.addPages", { count })}
              </button>
            ))}
            <button
              type="button"
              onClick={markComplete}
              className="rounded-full border border-primary bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
            >
              {t("progressDialog.markComplete")}
            </button>
          </div>
        </div>

        {/* Reading Status */}
        <div className="space-y-3 border-t border-border-light pt-5">
          <label className="text-sm font-semibold text-text-primary">
            {t("progressDialog.changeStatus")}
          </label>

          <div className="flex flex-wrap gap-2">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setStatus(option.key)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  status === option.key
                    ? `border-current ${option.color} bg-current/5`
                    : "border-border text-text-secondary hover:border-current"
                }`}
              >
                <StatusDot status={option.key} active={status === option.key} />
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
}

function StatusDot({
  status,
  active,
}: {
  status: ReadingStatus;
  active: boolean;
}) {
  const colors: Record<string, string> = {
    reading: "bg-blue-500",
    complete: "bg-primary",
    stopped: "bg-accent",
    dnf: "bg-red-500",
  };

  return (
    <span
      className={`inline-block h-2.5 w-2.5 rounded-full border-2 ${
        active
          ? `${colors[status]} border-transparent`
          : "border-text-tertiary bg-transparent"
      }`}
    />
  );
}

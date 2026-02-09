"use client";

import { Book } from "lucide-react";
import { useTranslations } from "next-intl";

export interface DnfBook {
  id: string;
  title: string;
  author: string;
  progressPercent: number;
  reason: string;
}

interface DnfBookCardProps {
  book: DnfBook;
  onClick?: () => void;
}

export function DnfBookCard({ book, onClick }: DnfBookCardProps) {
  const t = useTranslations("myBooks");

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") onClick(); } : undefined}
      className={`flex gap-4 rounded-xl border border-border bg-base-white p-4 sm:p-5${onClick ? " cursor-pointer transition-colors hover:border-accent/30" : ""}`}
    >
      <div className="flex h-24 w-18 shrink-0 items-center justify-center rounded-lg border-2 border-accent/40 bg-base sm:h-28 sm:w-20">
        <Book className="h-10 w-10 text-text-tertiary" strokeWidth={1.5} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
        <h3 className="truncate text-base font-semibold text-text-primary">
          {book.title}
        </h3>
        <p className="truncate text-sm text-text-secondary">{book.author}</p>
        <p className="text-sm font-medium text-accent">
          {t("progressRead", { percent: book.progressPercent })}
        </p>
        <span className="inline-flex w-fit rounded-md border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
          {book.reason}
        </span>
      </div>
    </div>
  );
}

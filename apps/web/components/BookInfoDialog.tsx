"use client";

import { useTranslations } from "next-intl";
import { BookOpen, Info, Trash2, Star } from "lucide-react";
import { Dialog } from "./Dialog";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";

export interface BookDetail {
  id: string;
  title: string;
  author: string;
  rating: number;
  reviewCount: number;
  totalPages: number;
  genre: string;
  publishedDate: string;
  description: string;
}

interface BookInfoDialogProps {
  open: boolean;
  onClose: () => void;
  book: BookDetail;
}

function StarRating({
  rating,
  reviewCount,
}: {
  rating: number;
  reviewCount: number;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => {
          const filled = i < Math.floor(rating);
          const half = !filled && i < rating;
          return (
            <Star
              key={i}
              className={`h-4 w-4 ${
                filled
                  ? "fill-amber-400 text-amber-400"
                  : half
                    ? "fill-amber-400/50 text-amber-400"
                    : "fill-none text-border"
              }`}
            />
          );
        })}
      </div>
      <span className="text-sm font-medium text-text-primary">{rating}</span>
      <span className="text-xs text-text-tertiary">
        ({reviewCount.toLocaleString()})
      </span>
    </div>
  );
}

export function BookInfoDialog({ open, onClose, book }: BookInfoDialogProps) {
  const t = useTranslations("bookInfoDialog");

  function handleStartReading() {
    // TODO: API 연동 - 읽기 시작 상태로 변경
    onClose();
  }

  function handleViewDetail() {
    // TODO: 상세 페이지로 이동
    onClose();
  }

  function handleRemove() {
    // TODO: API 연동 - 목록에서 제거
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t("title")}
      footer={
        <div className="flex w-full flex-wrap gap-2">
          <button
            type="button"
            onClick={handleStartReading}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            <BookOpen className="h-4 w-4" />
            {t("startReading")}
          </button>
          <button
            type="button"
            onClick={handleViewDetail}
            className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-base"
          >
            <Info className="h-4 w-4" />
            {t("viewDetail")}
          </button>
          <button
            type="button"
            onClick={handleRemove}
            className="flex items-center gap-1.5 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
            {t("removeFromList")}
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Book Header */}
        <div className="flex gap-5">
          <BookCoverPlaceholder className="h-40 w-28 shrink-0 sm:h-44 sm:w-32" />

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h3 className="text-lg font-bold text-text-primary">
              {book.title}
            </h3>
            <p className="text-sm text-text-secondary">{book.author}</p>

            <StarRating
              rating={book.rating}
              reviewCount={book.reviewCount}
            />

            {/* Meta Info */}
            <div className="mt-1 flex gap-4">
              <div>
                <p className="text-xs text-text-tertiary">{t("pages")}</p>
                <p className="text-sm font-medium text-text-primary">
                  {t("pageCount", { count: book.totalPages })}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-tertiary">{t("genre")}</p>
                <p className="text-sm font-medium text-text-primary">
                  {book.genre}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-tertiary">{t("published")}</p>
                <p className="text-sm font-medium text-text-primary">
                  {book.publishedDate}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2 border-t border-border-light pt-4">
          <h4 className="text-sm font-semibold text-text-primary">
            {t("description")}
          </h4>
          <p className="text-sm leading-relaxed text-text-secondary">
            {book.description}
          </p>
        </div>
      </div>
    </Dialog>
  );
}

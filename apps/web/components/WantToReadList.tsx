"use client";

import { useTranslations } from "next-intl";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";
import { PlusIcon } from "./icons";
import { SectionHeader } from "./SectionHeader";
import { Link } from "../i18n/navigation";

interface WantToReadBook {
  id: string;
  title: string;
  author: string;
}

const MOCK_WANT_TO_READ: WantToReadBook[] = [
  { id: "1", title: "책 제목", author: "저자명" },
  { id: "2", title: "책 제목", author: "저자명" },
  { id: "3", title: "책 제목", author: "저자명" },
  { id: "4", title: "책 제목", author: "저자명" },
  { id: "5", title: "책 제목", author: "저자명" },
];

export function WantToReadList() {
  const t = useTranslations();

  return (
    <section className="space-y-4">
      <SectionHeader
        title={t("home.wantToRead")}
        moreHref="/my-books/want-to-read"
      />

      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="flex gap-4">
          {MOCK_WANT_TO_READ.map((book) => (
            <div key={book.id} className="w-32 shrink-0 sm:w-36">
              <BookCoverPlaceholder className="mb-2 h-44 w-full sm:h-48" />
              <p className="truncate text-sm font-medium text-text-primary">
                {book.title}
              </p>
              <p className="truncate text-xs text-text-secondary">
                {book.author}
              </p>
            </div>
          ))}

          <div className="w-32 shrink-0 sm:w-36">
            <Link
              href="/search"
              className="mb-2 flex h-44 w-full items-center justify-center rounded-lg border border-dashed border-border bg-base-white transition-colors hover:border-primary hover:bg-base sm:h-48"
            >
              <PlusIcon className="h-8 w-8 text-text-tertiary" />
            </Link>
            <p className="text-sm font-medium text-primary">
              {t("common.addBook")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

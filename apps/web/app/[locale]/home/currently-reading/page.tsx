"use client";

import { useTranslations } from "next-intl";
import { PageHeader } from "../../../../components/PageHeader";
import {
  ReadingBookCard,
  type ReadingBook,
} from "../../../../components/ReadingBookCard";

const MOCK_READING_BOOKS: ReadingBook[] = [
  {
    id: "1",
    title: "원씽 (The One Thing)",
    author: "게리 켈러, 제이 파파산",
    currentPage: 180,
    totalPages: 400,
    startedAt: "2024.01.15",
  },
  {
    id: "2",
    title: "아토믹 해빗",
    author: "제임스 클리어",
    currentPage: 210,
    totalPages: 300,
    startedAt: "2024.01.08",
  },
  {
    id: "3",
    title: "데미안",
    author: "헤르만 헤세",
    currentPage: 48,
    totalPages: 240,
    startedAt: "2024.01.20",
  },
];

export default function CurrentlyReadingPage() {
  const t = useTranslations();

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title={t("home.currentlyReading")}
        actionLabel={t("common.register")}
        actionHref="/home/registration"
        count={MOCK_READING_BOOKS.length}
        countLabel={t("common.totalBooks", {
          count: MOCK_READING_BOOKS.length,
        })}
      />

      <div className="space-y-4">
        {MOCK_READING_BOOKS.map((book) => (
          <ReadingBookCard key={book.id} book={book} />
        ))}
      </div>
    </main>
  );
}

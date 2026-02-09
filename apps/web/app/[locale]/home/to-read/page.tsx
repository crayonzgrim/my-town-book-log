"use client";

import { useTranslations } from "next-intl";
import { PageHeader } from "../../../../components/PageHeader";
import {
  ToReadBookCard,
  type ToReadBook,
} from "../../../../components/ToReadBookCard";

const MOCK_TO_READ_BOOKS: ToReadBook[] = [
  {
    id: "1",
    title: "클린 코드 (Clean Code)",
    author: "로버트 C. 마틴",
    registeredAt: "2024.01.20",
  },
  {
    id: "2",
    title: "사피엔스",
    author: "유발 하라리",
    registeredAt: "2024.01.18",
  },
  {
    id: "3",
    title: "몰입의 즐거움",
    author: "미하이 칙센트미하이",
    registeredAt: "2024.01.15",
  },
  {
    id: "4",
    title: "이기적 유전자",
    author: "리처드 도킨스",
    registeredAt: "2024.01.10",
  },
  {
    id: "5",
    title: "총, 균, 쇠",
    author: "재레드 다이아몬드",
    registeredAt: "2024.01.05",
  },
];

export default function ToReadPage() {
  const t = useTranslations();

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title={t("home.wantToRead")}
        actionLabel={t("common.register")}
        actionHref="/home/registration"
        count={MOCK_TO_READ_BOOKS.length}
        countLabel={t("common.totalBooks", {
          count: MOCK_TO_READ_BOOKS.length,
        })}
      />

      <div className="space-y-4">
        {MOCK_TO_READ_BOOKS.map((book) => (
          <ToReadBookCard key={book.id} book={book} />
        ))}
      </div>
    </main>
  );
}

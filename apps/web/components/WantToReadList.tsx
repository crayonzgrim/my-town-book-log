"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";
import { SectionHeader } from "./SectionHeader";
import { AddBookDialog } from "./AddBookDialog";
import { BookInfoDialog, type BookDetail } from "./BookInfoDialog";

const MOCK_WANT_TO_READ: BookDetail[] = [
  {
    id: "1",
    title: "사피엔스",
    author: "유발 하라리",
    rating: 4.3,
    reviewCount: 1234,
    totalPages: 650,
    genre: "역사",
    publishedDate: "2015.11.24",
    description:
      "10만 년 전 지구상에는 최소 6종의 인간 종이 살고 있었다. 그런데 오늘날에는 한 종, 호모 사피엔스만이 남아 있다. 무엇이 이런 변화를 가져왔을까?",
  },
  {
    id: "2",
    title: "클린 코드",
    author: "로버트 C. 마틴",
    rating: 4.5,
    reviewCount: 892,
    totalPages: 464,
    genre: "프로그래밍",
    publishedDate: "2013.12.24",
    description:
      "프로그래머라면 누구나 좋은 코드의 중요성을 알고 있다. 이 책은 나쁜 코드를 좋은 코드로 바꾸는 실용적인 방법을 알려준다.",
  },
  {
    id: "3",
    title: "아토믹 해빗",
    author: "제임스 클리어",
    rating: 4.6,
    reviewCount: 2156,
    totalPages: 320,
    genre: "자기계발",
    publishedDate: "2019.02.26",
    description:
      "습관은 자기 향상이라는 복리 이자와 같다. 매일 1%씩 나아지면 1년 뒤에는 37배 더 나아진다.",
  },
  {
    id: "4",
    title: "데미안",
    author: "헤르만 헤세",
    rating: 4.2,
    reviewCount: 567,
    totalPages: 240,
    genre: "소설",
    publishedDate: "2009.01.20",
    description:
      "새는 알에서 나오려고 투쟁한다. 알은 세계이다. 태어나려는 자는 하나의 세계를 깨뜨려야 한다.",
  },
  {
    id: "5",
    title: "총, 균, 쇠",
    author: "재레드 다이아몬드",
    rating: 4.1,
    reviewCount: 743,
    totalPages: 752,
    genre: "역사",
    publishedDate: "2005.12.19",
    description:
      "왜 어떤 민족들은 다른 민족들을 정복하고 지배하게 되었을까? 인류 문명의 운명을 결정지은 환경적 요인들을 탐구한다.",
  },
];

export function WantToReadList() {
  const t = useTranslations();
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookDetail | null>(null);

  return (
    <>
      <section className="space-y-4">
        <SectionHeader
          title={t("home.wantToRead")}
          moreHref="/home/to-read"
        />

        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-4">
            <div className="w-32 shrink-0 sm:w-36">
              <button
                type="button"
                onClick={() => setAddDialogOpen(true)}
                className="mb-2 flex h-44 w-full items-center justify-center rounded-lg border border-dashed border-border bg-base-white transition-colors hover:border-primary hover:bg-base sm:h-48"
              >
                <Plus className="h-8 w-8 text-text-tertiary" />
              </button>
              <p className="text-sm font-medium text-primary">
                {t("common.addBook")}
              </p>
            </div>

            {MOCK_WANT_TO_READ.map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => setSelectedBook(book)}
                className="w-32 shrink-0 text-left sm:w-36"
              >
                <BookCoverPlaceholder className="mb-2 h-44 w-full transition-shadow hover:shadow-md sm:h-48" />
                <p className="truncate text-sm font-medium text-text-primary">
                  {book.title}
                </p>
                <p className="truncate text-xs text-text-secondary">
                  {book.author}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <AddBookDialog
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
      />

      {selectedBook && (
        <BookInfoDialog
          open={!!selectedBook}
          onClose={() => setSelectedBook(null)}
          book={selectedBook}
        />
      )}
    </>
  );
}

"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { ArrowLeft, BookCheck, BookX } from "lucide-react";
import { useRouter } from "../../../i18n/navigation";
import { ReadBookCard } from "../../../components/ReadBookCard";
import { DnfBookCard } from "../../../components/DnfBookCard";
import { BookInfoDialog, type BookDetail } from "../../../components/BookInfoDialog";
import type { ReadBook } from "../../../components/ReadBookCard";
import type { DnfBook } from "../../../components/DnfBookCard";

const MOCK_READ_BOOKS: ReadBook[] = [
  {
    id: "1",
    title: "1984",
    author: "조지 오웰",
    rating: 4.5,
    completedAt: "2025년 1월",
  },
  {
    id: "2",
    title: "어린 왕자",
    author: "앙투안 드 생텍쥐페리",
    rating: 5.0,
    completedAt: "2024년 12월",
  },
  {
    id: "3",
    title: "데미안",
    author: "헤르만 헤세",
    rating: 4.8,
    completedAt: "2024년 11월",
  },
  {
    id: "4",
    title: "참을 수 없는 존재의 가벼움",
    author: "밀란 쿤데라",
    rating: 4.2,
    completedAt: "2024년 10월",
  },
  {
    id: "5",
    title: "노르웨이의 숲",
    author: "무라카미 하루키",
    rating: 4.3,
    completedAt: "2024년 9월",
  },
  {
    id: "6",
    title: "사피엔스",
    author: "유발 하라리",
    rating: 4.7,
    completedAt: "2024년 8월",
  },
];

const MOCK_DNF_BOOKS: DnfBook[] = [
  {
    id: "1",
    title: "전쟁과 평화",
    author: "레프 톨스토이",
    progressPercent: 35,
    reason: "너무 길어서",
  },
  {
    id: "2",
    title: "율리시스",
    author: "제임스 조이스",
    progressPercent: 12,
    reason: "이해하기 어려움",
  },
  {
    id: "3",
    title: "무한의 끝에서",
    author: "손원평",
    progressPercent: 50,
    reason: "흥미를 잃음",
  },
  {
    id: "4",
    title: "카라마조프가의 형제들",
    author: "표도르 도스토옙스키",
    progressPercent: 20,
    reason: "시간 부족",
  },
];

// BookDetail 매핑 (카드 클릭 시 다이얼로그에 표시할 상세 정보)
const BOOK_DETAILS: Record<string, BookDetail> = {
  "read-1": { id: "1", title: "1984", author: "조지 오웰", rating: 4.5, reviewCount: 3421, totalPages: 368, genre: "소설", publishedDate: "2003.06.20", description: "조지 오웰의 대표작. 전체주의 사회의 공포를 그린 디스토피아 소설로, 빅 브라더가 지배하는 감시 사회를 통해 자유와 진실의 의미를 탐구한다." },
  "read-2": { id: "2", title: "어린 왕자", author: "앙투안 드 생텍쥐페리", rating: 5.0, reviewCount: 5672, totalPages: 136, genre: "소설", publishedDate: "2007.03.15", description: "사막에 불시착한 비행사가 만난 어린 왕자의 이야기. 어른들의 세계를 동화적 시선으로 바라보며, 사랑과 관계의 본질을 이야기한다." },
  "read-3": { id: "3", title: "데미안", author: "헤르만 헤세", rating: 4.8, reviewCount: 2134, totalPages: 240, genre: "소설", publishedDate: "2009.01.20", description: "새는 알에서 나오려고 투쟁한다. 알은 세계이다. 태어나려는 자는 하나의 세계를 깨뜨려야 한다." },
  "read-4": { id: "4", title: "참을 수 없는 존재의 가벼움", author: "밀란 쿤데라", rating: 4.2, reviewCount: 1876, totalPages: 432, genre: "소설", publishedDate: "2009.07.10", description: "프라하의 봄을 배경으로 네 남녀의 사랑과 삶을 그린 철학적 소설. 존재의 가벼움과 무거움 사이에서 인간의 선택을 탐구한다." },
  "read-5": { id: "5", title: "노르웨이의 숲", author: "무라카미 하루키", rating: 4.3, reviewCount: 2890, totalPages: 480, genre: "소설", publishedDate: "2010.09.01", description: "와타나베가 회상하는 1960년대 말 일본의 청춘 이야기. 사랑과 상실, 성장과 고독을 섬세하게 그린 무라카미 하루키의 대표작." },
  "read-6": { id: "6", title: "사피엔스", author: "유발 하라리", rating: 4.7, reviewCount: 4231, totalPages: 650, genre: "역사", publishedDate: "2015.11.24", description: "10만 년 전 지구상에는 최소 6종의 인간 종이 살고 있었다. 오늘날에는 한 종, 호모 사피엔스만이 남아 있다." },
  "dnf-1": { id: "1", title: "전쟁과 평화", author: "레프 톨스토이", rating: 4.4, reviewCount: 1523, totalPages: 2400, genre: "소설", publishedDate: "2018.05.10", description: "나폴레옹 전쟁 시기 러시아 귀족 사회를 배경으로 한 대하소설. 전쟁과 평화, 사랑과 죽음을 통해 인간 존재의 의미를 탐구한다." },
  "dnf-2": { id: "2", title: "율리시스", author: "제임스 조이스", rating: 4.1, reviewCount: 876, totalPages: 1100, genre: "소설", publishedDate: "2012.03.22", description: "1904년 6월 16일 더블린에서의 하루를 그린 모더니즘 문학의 걸작. 의식의 흐름 기법으로 인간 내면의 세계를 탐험한다." },
  "dnf-3": { id: "3", title: "무한의 끝에서", author: "손원평", rating: 3.9, reviewCount: 432, totalPages: 360, genre: "소설", publishedDate: "2020.08.15", description: "시간과 공간의 경계를 넘나드는 SF 소설. 무한한 우주 속에서 인간의 존재 의미를 물어보는 철학적 이야기." },
  "dnf-4": { id: "4", title: "카라마조프가의 형제들", author: "표도르 도스토옙스키", rating: 4.6, reviewCount: 2345, totalPages: 1200, genre: "소설", publishedDate: "2009.11.30", description: "아버지 살해 사건을 중심으로 세 형제의 삶과 사상을 그린 도스토옙스키의 마지막 걸작. 신앙과 이성, 선과 악의 대립을 탐구한다." },
};

type Tab = "read" | "dnf";

export default function MyBooksPage() {
  const t = useTranslations("myBooks");
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as Tab) || "read";
  const [activeTab, setActiveTab] = useState<Tab>(initialTab);
  const [selectedBook, setSelectedBook] = useState<BookDetail | null>(null);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-text-primary transition-colors hover:bg-base-white"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-text-primary sm:text-2xl">
          {t("title")}
        </h1>
      </div>

      {/* Folder tabs + content area */}
      <div className="mt-6">
        {/* Folder tab handles */}
        <div className="flex">
          <button
            type="button"
            onClick={() => setActiveTab("read")}
            className={`flex items-center gap-1.5 rounded-t-lg border border-b-0 px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === "read"
                ? "border-border bg-base-white text-primary"
                : "border-transparent bg-transparent text-text-tertiary hover:text-text-secondary"
            }`}
          >
            <BookCheck className="h-3.5 w-3.5" />
            {t("tabRead")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("dnf")}
            className={`flex items-center gap-1.5 rounded-t-lg border border-b-0 px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === "dnf"
                ? "border-border bg-base-white text-accent"
                : "border-transparent bg-transparent text-text-tertiary hover:text-text-secondary"
            }`}
          >
            <BookX className="h-3.5 w-3.5" />
            {t("tabDnf")}
          </button>
        </div>

        {/* Content panel */}
        <div className="rounded-b-xl rounded-tr-xl border border-border bg-base-white p-5 sm:p-6">
          {activeTab === "read" && (
            <ReadBooksSection
              books={MOCK_READ_BOOKS}
              onBookClick={(book) => setSelectedBook(BOOK_DETAILS[`read-${book.id}`] ?? null)}
            />
          )}
          {activeTab === "dnf" && (
            <DnfSection
              books={MOCK_DNF_BOOKS}
              onBookClick={(book) => setSelectedBook(BOOK_DETAILS[`dnf-${book.id}`] ?? null)}
            />
          )}
        </div>
      </div>

      {/* Book Info Dialog */}
      {selectedBook && (
        <BookInfoDialog
          open={!!selectedBook}
          onClose={() => setSelectedBook(null)}
          book={selectedBook}
        />
      )}
    </main>
  );
}

function ReadBooksSection({
  books,
  onBookClick,
}: {
  books: ReadBook[];
  onBookClick: (book: ReadBook) => void;
}) {
  const t = useTranslations("myBooks");

  return (
    <div className="space-y-5">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <BookCheck className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-lg font-bold text-text-primary">
            {t("readBooksTitle")}
          </h2>
          <button
            type="button"
            className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
          >
            {t("addBook")}
          </button>
        </div>
        <span className="text-sm text-text-secondary">
          {t("readBooksCount", { count: books.length })}
        </span>
      </div>

      {/* Grid */}
      {books.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {books.map((book) => (
            <ReadBookCard
              key={book.id}
              book={book}
              onClick={() => onBookClick(book)}
            />
          ))}
        </div>
      ) : (
        <EmptyState message={t("emptyRead")} />
      )}
    </div>
  );
}

function DnfSection({
  books,
  onBookClick,
}: {
  books: DnfBook[];
  onBookClick: (book: DnfBook) => void;
}) {
  const t = useTranslations("myBooks");

  return (
    <div className="space-y-5">
      {/* Section header */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
              <BookX className="h-5 w-5 text-accent" />
            </div>
            <h2 className="text-lg font-bold text-text-primary">
              {t("dnfTitle")}
            </h2>
            <button
              type="button"
              className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              {t("addBook")}
            </button>
          </div>
          <span className="text-sm text-text-secondary">
            {t("dnfCount", { count: books.length })}
          </span>
        </div>
        <p className="ml-12 text-sm text-text-secondary">{t("dnfSubtitle")}</p>
      </div>

      {/* Grid */}
      {books.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {books.map((book) => (
            <DnfBookCard
              key={book.id}
              book={book}
              onClick={() => onBookClick(book)}
            />
          ))}
        </div>
      ) : (
        <EmptyState message={t("emptyDnf")} />
      )}
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex items-center justify-center rounded-xl border border-border py-16">
      <p className="text-sm text-text-tertiary">{message}</p>
    </div>
  );
}

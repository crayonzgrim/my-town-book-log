"use client";

import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { PageHeader } from "../../../../components/PageHeader";
import { BookCoverPlaceholder } from "../../../../components/BookCoverPlaceholder";

interface MockBook {
  id: string;
  title: string;
  author: string;
  rating: number;
}

const MOCK_BOOKS_BY_LIST: Record<string, MockBook[]> = {
  "best-books-ever": [
    { id: "1", title: "To Kill a Mockingbird", author: "Harper Lee", rating: 4.5 },
    { id: "2", title: "1984", author: "George Orwell", rating: 4.4 },
    { id: "3", title: "Pride and Prejudice", author: "Jane Austen", rating: 4.3 },
    { id: "4", title: "The Great Gatsby", author: "F. Scott Fitzgerald", rating: 4.2 },
    { id: "5", title: "One Hundred Years of Solitude", author: "Gabriel Garcia Marquez", rating: 4.5 },
    { id: "6", title: "Brave New World", author: "Aldous Huxley", rating: 4.1 },
  ],
  "must-read-once": [
    { id: "1", title: "사피엔스", author: "유발 하라리", rating: 4.6 },
    { id: "2", title: "총, 균, 쇠", author: "재레드 다이아몬드", rating: 4.3 },
    { id: "3", title: "코스모스", author: "칼 세이건", rating: 4.5 },
    { id: "4", title: "이기적 유전자", author: "리처드 도킨스", rating: 4.2 },
    { id: "5", title: "죄와 벌", author: "도스토예프스키", rating: 4.4 },
  ],
  "best-ya-books": [
    { id: "1", title: "해리 포터", author: "J.K. 롤링", rating: 4.7 },
    { id: "2", title: "헝거 게임", author: "수잔 콜린스", rating: 4.3 },
    { id: "3", title: "어린 왕자", author: "생텍쥐페리", rating: 4.6 },
    { id: "4", title: "나니아 연대기", author: "C.S. 루이스", rating: 4.2 },
  ],
  "best-book-boyfriends": [
    { id: "1", title: "Pride and Prejudice", author: "Jane Austen", rating: 4.5 },
    { id: "2", title: "Jane Eyre", author: "Charlotte Brontë", rating: 4.3 },
    { id: "3", title: "Outlander", author: "Diana Gabaldon", rating: 4.4 },
    { id: "4", title: "The Notebook", author: "Nicholas Sparks", rating: 4.1 },
  ],
  "best-2000s": [
    { id: "1", title: "The Kite Runner", author: "Khaled Hosseini", rating: 4.4 },
    { id: "2", title: "The Road", author: "Cormac McCarthy", rating: 4.2 },
    { id: "3", title: "The Book Thief", author: "Markus Zusak", rating: 4.5 },
    { id: "4", title: "Life of Pi", author: "Yann Martel", rating: 4.1 },
    { id: "5", title: "Atonement", author: "Ian McEwan", rating: 4.0 },
  ],
  "what-to-read-next": [
    { id: "1", title: "Project Hail Mary", author: "Andy Weir", rating: 4.6 },
    { id: "2", title: "Klara and the Sun", author: "Kazuo Ishiguro", rating: 4.1 },
    { id: "3", title: "The Midnight Library", author: "Matt Haig", rating: 4.3 },
    { id: "4", title: "Anxious People", author: "Fredrik Backman", rating: 4.2 },
  ],
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="h-3.5 w-3.5 fill-accent text-accent" />
      <span className="text-xs text-text-secondary">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function BookListDetailPage() {
  const params = useParams();
  const listId = params.id as string;
  const t = useTranslations();

  const books = MOCK_BOOKS_BY_LIST[listId] ?? [];
  const listTitle = t(`bookLists.lists.${listId}.title`);
  const listDescription = t(`bookLists.lists.${listId}.description`);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title={listTitle}
        count={books.length}
        countLabel={t("bookLists.bookCount", { count: books.length })}
      />

      <p className="text-sm text-text-secondary">{listDescription}</p>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {books.map((book) => (
          <div key={book.id} className="space-y-2">
            <BookCoverPlaceholder className="aspect-[2/3] w-full" />
            <div className="space-y-1">
              <h3 className="line-clamp-2 text-sm font-semibold text-text-primary">
                {book.title}
              </h3>
              <p className="truncate text-xs text-text-secondary">
                {book.author}
              </p>
              <StarRating rating={book.rating} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

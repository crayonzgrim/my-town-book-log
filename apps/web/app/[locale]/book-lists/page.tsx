'use client';

import {
  Award,
  Bookmark,
  BookMarked,
  Globe,
  Heart,
  RefreshCw
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { BookListCard } from '../../../components/BookListCard';

interface BookListConfig {
  id: string;
  icon: typeof Award;
  iconBg: string;
  iconColor: string;
  bookCount: number;
}

const BOOK_LISTS: BookListConfig[] = [
  {
    id: 'best-books-ever',
    icon: Award,
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600',
    bookCount: 128
  },
  {
    id: 'must-read-once',
    icon: Bookmark,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    bookCount: 95
  },
  {
    id: 'best-ya-books',
    icon: Globe,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    bookCount: 72
  },
  {
    id: 'best-book-boyfriends',
    icon: Heart,
    iconBg: 'bg-pink-50',
    iconColor: 'text-pink-600',
    bookCount: 64
  },
  {
    id: 'best-2000s',
    icon: BookMarked,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    bookCount: 83
  },
  {
    id: 'what-to-read-next',
    icon: RefreshCw,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    bookCount: 56
  }
];

export default function BookListsPage() {
  const t = useTranslations('bookLists');

  return (
    <div>
      <div className="bg-primary">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {t('title')}
          </h1>
          <p className="mt-2 text-sm text-white/80 sm:text-base">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {BOOK_LISTS.map((list) => {
            const IconComponent = list.icon;
            return (
              <BookListCard
                key={list.id}
                id={list.id}
                icon={
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${list.iconBg}`}
                  >
                    <IconComponent className={`h-5 w-5 ${list.iconColor}`} />
                  </div>
                }
                title={t(`lists.${list.id}.title`)}
                description={t(`lists.${list.id}.description`)}
                bookCountLabel={t('bookCount', { count: list.bookCount })}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

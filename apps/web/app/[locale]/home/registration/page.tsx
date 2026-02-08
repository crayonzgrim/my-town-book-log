'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { BookCoverPlaceholder } from '../../../../components/BookCoverPlaceholder';
import { SearchIcon } from '../../../../components/icons';

type RegistrationOption = 'want-to-read' | 'currently-reading';

interface SearchResultBook {
  id: string;
  title: string;
  author: string;
  genre: string;
  pages: number;
  description: string;
  registered: boolean;
}

const MOCK_SEARCH_RESULTS: SearchResultBook[] = [
  {
    id: '1',
    title: '데미안',
    author: '헤르만 헤세',
    genre: '소설',
    pages: 248,
    description: '새는 알에서 나오려고 투쟁한다. 알은 세계이다...',
    registered: false
  },
  {
    id: '2',
    title: '1984',
    author: '조지 오웰',
    genre: '소설',
    pages: 352,
    description: '빅 브라더가 당신을 지켜보고 있다...',
    registered: true
  },
  {
    id: '3',
    title: '어린 왕자',
    author: '생텍쥐페리',
    genre: '소설',
    pages: 96,
    description: '사막에 불시착한 비행사와 어린 왕자의 만남...',
    registered: false
  }
];

export default function RegistrationPage() {
  const t = useTranslations();
  const [query, setQuery] = useState('');
  const [selectedOption, setSelectedOption] =
    useState<RegistrationOption>('want-to-read');
  const [results] = useState<SearchResultBook[]>(MOCK_SEARCH_RESULTS);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    // TODO: API 연동
  }

  function handleRegister(bookId: string) {
    // TODO: API 연동
    console.log('Register book:', bookId, 'as:', selectedOption);
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Left: Search & Results */}
        <div className="flex-1 space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-text-primary">
              {t('registration.title')}
            </h1>
            <p className="text-sm text-text-secondary">
              {t('registration.subtitle')}
            </p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('registration.searchPlaceholder')}
                className="w-full rounded-lg border border-border bg-base-white py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-tertiary focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
            >
              {t('registration.searchButton')}
            </button>
          </form>

          {/* Search Results */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-text-primary">
              {t('registration.searchResults', { count: results.length })}
            </h2>

            <div className="space-y-3">
              {results.map((book) => (
                <div
                  key={book.id}
                  className="flex items-center gap-4 rounded-xl border border-border bg-base-white p-4"
                >
                  <BookCoverPlaceholder className="h-20 w-14 shrink-0" />

                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-sm font-semibold text-text-primary">
                      {book.title}
                    </h3>
                    <p className="text-xs text-text-secondary">
                      {book.author} · {book.genre} · {book.pages}쪽
                    </p>
                    <p className="truncate text-xs text-text-tertiary">
                      {book.description}
                    </p>
                  </div>

                  {book.registered ? (
                    <span className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-xs font-medium text-text-secondary">
                      <CheckCircleIcon className="h-3.5 w-3.5 text-primary" />
                      {t('registration.alreadyRegistered')}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRegister(book.id)}
                      className="shrink-0 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-primary-hover"
                    >
                      {t('common.register')}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Registration Options Sidebar */}
        <div className="w-full lg:w-72">
          <div className="sticky top-24 space-y-4 rounded-xl border border-border bg-base-white p-5">
            <h3 className="text-sm font-bold text-text-primary">
              {t('registration.optionsTitle')}
            </h3>

            <div className="space-y-3">
              <OptionCard
                selected={selectedOption === 'want-to-read'}
                onClick={() => setSelectedOption('want-to-read')}
                label={t('registration.optionWantToRead')}
                description={t('registration.optionWantToReadDesc')}
              />
              <OptionCard
                selected={selectedOption === 'currently-reading'}
                onClick={() => setSelectedOption('currently-reading')}
                label={t('registration.optionCurrentlyReading')}
                description={t('registration.optionCurrentlyReadingDesc')}
              />
            </div>

            <div className="flex gap-2 rounded-lg bg-accent/10 p-3">
              <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
              <p className="text-xs leading-relaxed text-text-secondary">
                {t('registration.optionHint')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function OptionCard({
  selected,
  onClick,
  label,
  description
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
        selected
          ? 'border-primary bg-primary/5'
          : 'border-border hover:border-text-tertiary'
      }`}
    >
      <span
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
          selected ? 'border-primary' : 'border-text-tertiary'
        }`}
      >
        {selected && <span className="h-2 w-2 rounded-full bg-primary" />}
      </span>
      <div>
        <p
          className={`text-sm font-semibold ${
            selected ? 'text-text-primary' : 'text-text-secondary'
          }`}
        >
          {label}
        </p>
        <p className="mt-0.5 text-xs text-text-tertiary">{description}</p>
      </div>
    </button>
  );
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

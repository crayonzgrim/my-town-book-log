'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Calendar, CheckCircle, Save } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { BookCoverPlaceholder } from '../../../../../components/BookCoverPlaceholder';

// ─── Mock Data ───────────────────────────────────────────────

interface BookData {
  title: string;
  author: string;
  deadline: string;
  totalPages: number;
  groupTotal: number;
  groupDone: number;
  members: {
    name: string;
    initial: string;
    color: string;
    progress: number | 'done';
  }[];
  comments: {
    name: string;
    initial: string;
    color: string;
    time: string;
    text: string;
  }[];
}

const MOCK_BOOK_DATA: Record<string, BookData> = {
  'page-turners': {
    title: '데미안',
    author: '헤르만 헤세',
    deadline: '2월 15일',
    totalPages: 248,
    groupTotal: 18,
    groupDone: 12,
    members: [
      { name: 'John Doe', initial: 'J', color: 'bg-primary', progress: 75 },
      { name: '김민지', initial: '김', color: 'bg-orange-500', progress: 'done' },
      { name: '박서준', initial: '박', color: 'bg-rose-500', progress: 50 },
      { name: '이수현', initial: '이', color: 'bg-emerald-500', progress: 'done' },
    ],
    comments: [
      {
        name: '김민지',
        initial: '김',
        color: 'bg-orange-500',
        time: 'hours3',
        text: '싱클레어의 내면 성장 과정이 정말 인상적이었어요. 특히 데미안과의 만남 이후 변화하는 모습이 너무 좋았습니다.',
      },
      {
        name: '박서준',
        initial: '박',
        color: 'bg-rose-500',
        time: 'hours5',
        text: '저는 아브락사스에 대한 설명이 가장 기억에 남아요. 선과 악을 모두 포함하는 신이라는 개념이 새로웠습니다.',
      },
      {
        name: '이수현',
        initial: '이',
        color: 'bg-emerald-500',
        time: 'yesterday',
        text: '이 책을 읽으면서 제 학창시절이 많이 떠올랐어요. 자아를 찾아가는 과정이 공감했습니다.',
      },
    ],
  },
  'mind-expanders': {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    deadline: '2월 20일',
    totalPages: 443,
    groupTotal: 14,
    groupDone: 8,
    members: [
      { name: 'John Doe', initial: 'J', color: 'bg-primary', progress: 60 },
      { name: '최유진', initial: '최', color: 'bg-violet-500', progress: 'done' },
      { name: '정하늘', initial: '정', color: 'bg-sky-500', progress: 40 },
    ],
    comments: [
      {
        name: '최유진',
        initial: '최',
        color: 'bg-violet-500',
        time: 'hours3',
        text: '인류의 역사를 이렇게 거시적으로 바라볼 수 있다니, 정말 흥미로운 관점이에요.',
      },
    ],
  },
};

// ─── Component ───────────────────────────────────────────────

export default function GroupBookPage() {
  const params = useParams();
  const groupId = params.id as string;
  const t = useTranslations('groupBook');

  const data = MOCK_BOOK_DATA[groupId] ?? MOCK_BOOK_DATA['page-turners']!;
  const groupPercent = Math.round((data.groupDone / data.groupTotal) * 100);

  const [currentPage, setCurrentPage] = useState(156);
  const [comment, setComment] = useState('');

  const myPercent = Math.round((currentPage / data.totalPages) * 100);
  const remainingMembers = data.groupTotal - data.members.length;

  function getTimeLabel(time: string) {
    if (time.startsWith('hours')) {
      const count = parseInt(time.replace('hours', '')) || 2;
      return t('timeAgo.hours', { count });
    }
    if (time === 'yesterday') return t('timeAgo.yesterday');
    const count = parseInt(time.replace('days', '')) || 3;
    return t('timeAgo.days', { count });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* ─── Left Column ─── */}
        <div className="min-w-0 flex-1 space-y-6">
          {/* Book Header */}
          <div className="flex gap-5">
            <BookCoverPlaceholder className="h-40 w-28 shrink-0 sm:h-48 sm:w-32" />
            <div className="min-w-0 flex-1 space-y-2 py-1">
              <h1 className="text-xl font-bold text-text-primary sm:text-2xl">
                {data.title}
              </h1>
              <p className="text-sm text-text-secondary">{data.author}</p>
              <div className="flex items-center gap-1.5 text-sm text-primary">
                <Calendar className="h-3.5 w-3.5" />
                <span>{t('readBy', { date: data.deadline })}</span>
              </div>
              <span className="mt-1 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {t('currentlyReading')}
              </span>
            </div>
          </div>

          {/* 내 읽기 진행 */}
          <div className="rounded-xl border border-border bg-base-white p-5">
            <h2 className="text-sm font-bold text-text-primary">
              {t('myProgress')}
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <span className="shrink-0 text-sm text-text-secondary">
                {t('currentPage')}
              </span>
              <input
                type="number"
                value={currentPage}
                onChange={(e) => setCurrentPage(Number(e.target.value))}
                min={0}
                max={data.totalPages}
                className="w-20 rounded-lg border border-border bg-base-white px-3 py-2 text-center text-sm font-semibold text-text-primary focus:border-primary focus:outline-none"
              />
              <span className="text-sm text-text-secondary">
                {t('totalPages', { total: data.totalPages })}
              </span>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {myPercent}%
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-border-light"
              >
                <Save className="h-4 w-4" />
                {t('save')}
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
              >
                <CheckCircle className="h-4 w-4" />
                {t('markComplete')}
              </button>
            </div>
          </div>

          {/* 그룹 진행률 */}
          <div className="rounded-xl border border-border bg-base-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-text-primary">
                {t('groupProgress')}
              </h2>
              <span className="text-sm font-semibold text-primary">
                {groupPercent}%
              </span>
            </div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-border-light">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${groupPercent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-text-tertiary">
              {t('progressStatus', {
                total: data.groupTotal,
                done: data.groupDone,
              })}
            </p>
          </div>

          {/* 코멘트 */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-text-primary">
                {t('comments')}
              </h2>
              <span className="text-sm text-text-tertiary">
                {t('commentCount', { count: data.comments.length })}
              </span>
            </div>

            {/* Comment Input */}
            <div className="mt-4 rounded-xl border border-border bg-base-white p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                  J
                </div>
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t('commentPlaceholder')}
                  className="min-w-0 flex-1 border-none bg-transparent text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none"
                />
              </div>
            </div>

            {/* Comments List */}
            <div className="mt-3 space-y-3">
              {data.comments.map((c, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-base-white p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${c.color}`}
                    >
                      {c.initial}
                    </div>
                    <span className="text-sm font-semibold text-text-primary">
                      {c.name}
                    </span>
                    <span className="text-xs text-text-tertiary">
                      {getTimeLabel(c.time)}
                    </span>
                  </div>
                  <p className="mt-2.5 pl-11 text-sm leading-relaxed text-text-secondary">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ─── Right Sidebar ─── */}
        <div className="w-full lg:w-72">
          <div className="rounded-xl border border-border bg-base-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-text-primary">
                {t('readingMembers')}
              </h3>
              <span className="text-xs text-text-tertiary">
                {data.groupTotal}명
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              {data.members.map((m, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${m.color}`}
                  >
                    {m.initial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-text-primary">
                      {m.name}
                    </p>
                    <p className="text-xs text-primary">
                      {m.progress === 'done'
                        ? t('done')
                        : t('percentDone', { percent: m.progress })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {remainingMembers > 0 && (
              <button
                type="button"
                className="mt-4 text-sm font-medium text-primary hover:underline"
              >
                {t('showMore', { count: remainingMembers })}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

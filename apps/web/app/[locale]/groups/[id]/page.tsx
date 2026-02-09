'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import {
  BookOpen,
  Calendar,
  ChevronRight,
  Crown,
  Settings,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { BookCoverPlaceholder } from '../../../../components/BookCoverPlaceholder';
import { Link } from '../../../../i18n/navigation';

// ─── Types ───────────────────────────────────────────────────

type NavSection = 'activity' | 'members' | 'weeklyBook' | 'leaderboard' | 'recommendations';

interface GroupHomeData {
  name: { ko: string; en: string };
  initial: string;
  iconBg: string;
  description: { ko: string; en: string };
  memberCount: number;
  booksRead: number;
  startedAt: string;
  activities: {
    type: 'completedBook' | 'sharedReview' | 'joinedGroup' | 'startedBook' | 'updatedProgress';
    name: string;
    initial: string;
    color: string;
    book?: string;
    time: string;
    emoji: string;
  }[];
  members: {
    name: string;
    initial: string;
    color: string;
    isLeader?: boolean;
    booksRead: number;
    joinedAt: string;
  }[];
  leaderboard: {
    name: string;
    initial: string;
    color: string;
    booksRead: number;
    pagesRead: number;
  }[];
  recommendations: {
    title: string;
    author: string;
    votes: number;
    voted: boolean;
  }[];
  weeklyBook: {
    title: string;
    author: string;
    deadline: string;
    totalMembers: number;
    doneMembers: number;
  };
}

// ─── Mock Data ───────────────────────────────────────────────

const MOCK_GROUP_HOME: Record<string, GroupHomeData> = {
  'page-turners': {
    name: { ko: '서울 북 마라톤', en: 'Seoul Book Marathon' },
    initial: '서',
    iconBg: 'bg-primary',
    description: {
      ko: '함께 읽고 성장하는 서울의 독서 모임입니다. 매주 새로운 책을 읽고 인사이트를 공유합니다.',
      en: 'A Seoul reading group that grows together. We read new books every week and share insights.',
    },
    memberCount: 238,
    booksRead: 1523,
    startedAt: '2023.03',
    activities: [
      {
        type: 'completedBook',
        name: '김민수',
        initial: '김',
        color: 'bg-orange-500',
        book: '사피엔스',
        time: 'hours2',
        emoji: '📚',
      },
      {
        type: 'sharedReview',
        name: '이지은',
        initial: '이',
        color: 'bg-rose-500',
        time: 'hours5',
        emoji: '✍️',
      },
      {
        type: 'startedBook',
        name: '박서준',
        initial: '박',
        color: 'bg-violet-500',
        book: '데미안',
        time: 'hours8',
        emoji: '📖',
      },
      {
        type: 'joinedGroup',
        name: '최유진',
        initial: '최',
        color: 'bg-sky-500',
        time: 'yesterday',
        emoji: '👋',
      },
      {
        type: 'updatedProgress',
        name: '정하늘',
        initial: '정',
        color: 'bg-emerald-500',
        book: '1984',
        time: 'yesterday',
        emoji: '📊',
      },
      {
        type: 'completedBook',
        name: '한소희',
        initial: '한',
        color: 'bg-amber-500',
        book: '어린 왕자',
        time: 'days2',
        emoji: '📚',
      },
    ],
    members: [
      { name: 'John Doe', initial: 'J', color: 'bg-primary', isLeader: true, booksRead: 42, joinedAt: '2023.03' },
      { name: '김민수', initial: '김', color: 'bg-orange-500', booksRead: 38, joinedAt: '2023.04' },
      { name: '이지은', initial: '이', color: 'bg-rose-500', booksRead: 35, joinedAt: '2023.05' },
      { name: '박서준', initial: '박', color: 'bg-violet-500', booksRead: 29, joinedAt: '2023.06' },
      { name: '최유진', initial: '최', color: 'bg-sky-500', booksRead: 24, joinedAt: '2023.07' },
      { name: '정하늘', initial: '정', color: 'bg-emerald-500', booksRead: 21, joinedAt: '2023.08' },
    ],
    leaderboard: [
      { name: '김민수', initial: '김', color: 'bg-orange-500', booksRead: 5, pagesRead: 1842 },
      { name: 'John Doe', initial: 'J', color: 'bg-primary', booksRead: 4, pagesRead: 1456 },
      { name: '이지은', initial: '이', color: 'bg-rose-500', booksRead: 4, pagesRead: 1320 },
      { name: '박서준', initial: '박', color: 'bg-violet-500', booksRead: 3, pagesRead: 980 },
      { name: '최유진', initial: '최', color: 'bg-sky-500', booksRead: 2, pagesRead: 640 },
    ],
    recommendations: [
      { title: '코스모스', author: '칼 세이건', votes: 18, voted: false },
      { title: '총, 균, 쇠', author: '재레드 다이아몬드', votes: 15, voted: true },
      { title: '멋진 신세계', author: '올더스 헉슬리', votes: 12, voted: false },
      { title: '이기적 유전자', author: '리처드 도킨스', votes: 9, voted: false },
    ],
    weeklyBook: {
      title: '데미안',
      author: '헤르만 헤세',
      deadline: '2월 15일',
      totalMembers: 18,
      doneMembers: 12,
    },
  },
  'mind-expanders': {
    name: { ko: '시야를 넓히는 독서', en: 'Mind Expanders' },
    initial: '시',
    iconBg: 'bg-violet-500',
    description: {
      ko: '논픽션과 교양서를 통해 새로운 관점과 지식을 탐구하는 모임입니다.',
      en: 'Exploring new perspectives and knowledge through non-fiction and essays.',
    },
    memberCount: 156,
    booksRead: 892,
    startedAt: '2024.01',
    activities: [
      {
        type: 'completedBook',
        name: '최유진',
        initial: '최',
        color: 'bg-violet-500',
        book: 'Sapiens',
        time: 'hours3',
        emoji: '📚',
      },
      {
        type: 'sharedReview',
        name: '정하늘',
        initial: '정',
        color: 'bg-sky-500',
        time: 'hours6',
        emoji: '✍️',
      },
      {
        type: 'joinedGroup',
        name: '한소희',
        initial: '한',
        color: 'bg-amber-500',
        time: 'yesterday',
        emoji: '👋',
      },
    ],
    members: [
      { name: 'John Doe', initial: 'J', color: 'bg-primary', isLeader: true, booksRead: 28, joinedAt: '2024.01' },
      { name: '최유진', initial: '최', color: 'bg-violet-500', booksRead: 22, joinedAt: '2024.02' },
      { name: '정하늘', initial: '정', color: 'bg-sky-500', booksRead: 18, joinedAt: '2024.03' },
    ],
    leaderboard: [
      { name: 'John Doe', initial: 'J', color: 'bg-primary', booksRead: 3, pagesRead: 1120 },
      { name: '최유진', initial: '최', color: 'bg-violet-500', booksRead: 3, pagesRead: 980 },
      { name: '정하늘', initial: '정', color: 'bg-sky-500', booksRead: 2, pagesRead: 720 },
    ],
    recommendations: [
      { title: '넛지', author: '리처드 탈러', votes: 11, voted: false },
      { title: '생각에 관한 생각', author: '대니얼 카너먼', votes: 8, voted: true },
      { title: '팩트풀니스', author: '한스 로슬링', votes: 7, voted: false },
    ],
    weeklyBook: {
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      deadline: '2월 20일',
      totalMembers: 14,
      doneMembers: 8,
    },
  },
};

// ─── Component ───────────────────────────────────────────────

export default function GroupDetailPage() {
  const params = useParams();
  const groupId = params.id as string;
  const t = useTranslations('groupHome');
  const locale = useLocale();
  const isKo = locale === 'ko';

  const [activeSection, setActiveSection] = useState<NavSection>('activity');

  const data = MOCK_GROUP_HOME[groupId] ?? MOCK_GROUP_HOME['page-turners']!;

  function getTimeLabel(time: string) {
    if (time.startsWith('hours')) {
      const count = parseInt(time.replace('hours', '')) || 2;
      return t('timeAgo.hours', { count });
    }
    if (time === 'yesterday') return t('timeAgo.yesterday');
    const count = parseInt(time.replace('days', '')) || 3;
    return t('timeAgo.days', { count });
  }

  function getActivityText(activity: GroupHomeData['activities'][number]) {
    switch (activity.type) {
      case 'completedBook':
        return t('activity.completedBook', { name: activity.name, book: activity.book ?? '' });
      case 'sharedReview':
        return t('activity.sharedReview', { name: activity.name });
      case 'joinedGroup':
        return t('activity.joinedGroup', { name: activity.name });
      case 'startedBook':
        return t('activity.startedBook', { name: activity.name, book: activity.book ?? '' });
      case 'updatedProgress':
        return t('activity.updatedProgress', { name: activity.name, book: activity.book ?? '' });
    }
  }

  const NAV_ITEMS: { key: NavSection; label: string }[] = [
    { key: 'activity', label: t('nav.activityFeed') },
    { key: 'members', label: t('nav.members') },
    { key: 'weeklyBook', label: t('nav.weeklyBook') },
    { key: 'leaderboard', label: t('nav.leaderboard') },
    { key: 'recommendations', label: t('nav.recommendations') },
  ];

  return (
    <div>
      {/* Group Profile Header */}
      <div className="border-b border-border bg-base-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-4 flex items-center gap-1.5 text-xs text-text-tertiary">
            <Link href="/groups" className="hover:text-text-primary">
              {t('breadcrumb')}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-text-secondary">
              {isKo ? data.name.ko : data.name.en}
            </span>
          </div>

          <div className="flex items-start gap-5">
            {/* Group Icon */}
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold text-white sm:h-20 sm:w-20 sm:text-3xl ${data.iconBg}`}
            >
              {data.initial}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-xl font-bold text-text-primary sm:text-2xl">
                    {isKo ? data.name.ko : data.name.en}
                  </h1>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                    {isKo ? data.description.ko : data.description.en}
                  </p>
                </div>

                <button
                  type="button"
                  className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-text-tertiary transition-colors hover:bg-border-light hover:text-text-primary"
                >
                  <Settings className="h-4 w-4" />
                </button>
              </div>

              {/* Stats */}
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-secondary">
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-text-tertiary" />
                  {t('stats.members', { count: data.memberCount })}
                </span>
                <span className="text-border">·</span>
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5 text-text-tertiary" />
                  {t('stats.booksRead', { count: data.booksRead })}
                </span>
                <span className="text-border">·</span>
                <span>{t('stats.startedAt', { date: data.startedAt })}</span>
              </div>
            </div>
          </div>

          {/* Horizontal Navigation */}
          <nav className="mt-6 flex gap-1 overflow-x-auto">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveSection(item.key)}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  activeSection === item.key
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-secondary hover:bg-border-light hover:text-text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Activity Feed */}
        {activeSection === 'activity' && (
          <div className="space-y-3">
            <h2 className="text-base font-bold text-text-primary">
              {t('activity.title')}
            </h2>
            {data.activities.map((activity, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-border bg-base-white p-4"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${activity.color}`}
                >
                  {activity.initial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-text-primary">
                    {getActivityText(activity)}{' '}
                    <span className="ml-0.5">{activity.emoji}</span>
                  </p>
                  <p className="mt-1 text-xs text-text-tertiary">
                    {getTimeLabel(activity.time)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Members */}
        {activeSection === 'members' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-text-primary">
                {t('members.title')}
              </h2>
              <span className="text-sm text-text-tertiary">
                {data.memberCount}명
              </span>
            </div>
            {data.members.map((member, i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-xl border border-border bg-base-white p-4"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${member.color}`}
                >
                  {member.initial}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-text-primary">
                      {member.name}
                    </p>
                    {member.isLeader && (
                      <span className="flex items-center gap-0.5 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                        <Crown className="h-3 w-3" />
                        {t('members.leader')}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-text-tertiary">
                    <span>{t('members.booksRead', { count: member.booksRead })}</span>
                    <span>·</span>
                    <span>{t('members.joined', { date: member.joinedAt })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Weekly Book */}
        {activeSection === 'weeklyBook' && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-text-primary">
              {t('nav.weeklyBook')}
            </h2>
            <Link
              href={`/groups/${groupId}/weekly-book`}
              className="block rounded-xl border border-border bg-base-white p-5 transition-colors hover:border-primary/30"
            >
              <div className="flex gap-4">
                <BookCoverPlaceholder className="h-28 w-20 shrink-0" />
                <div className="min-w-0 flex-1 space-y-2">
                  <h3 className="text-base font-bold text-text-primary">
                    {data.weeklyBook.title}
                  </h3>
                  <p className="text-sm text-text-secondary">
                    {data.weeklyBook.author}
                  </p>
                  <div className="flex items-center gap-1.5 text-sm text-primary">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{t('weeklyBook.deadline', { date: data.weeklyBook.deadline })}</span>
                  </div>

                  {/* Progress */}
                  <div className="pt-1">
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-border-light">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{
                          width: `${Math.round((data.weeklyBook.doneMembers / data.weeklyBook.totalMembers) * 100)}%`,
                        }}
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-text-tertiary">
                      {t('weeklyBook.progressStatus', {
                        total: data.weeklyBook.totalMembers,
                        done: data.weeklyBook.doneMembers,
                      })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-text-tertiary" />
              </div>
            </Link>
          </div>
        )}

        {/* Leaderboard */}
        {activeSection === 'leaderboard' && (
          <div className="space-y-3">
            <h2 className="text-base font-bold text-text-primary">
              {t('leaderboard.title')}
            </h2>
            {data.leaderboard.map((entry, i) => {
              const rank = i + 1;
              const isTop3 = rank <= 3;
              const medalColors = ['text-amber-500', 'text-gray-400', 'text-orange-600'];
              return (
                <div
                  key={i}
                  className={`flex items-center gap-4 rounded-xl border bg-base-white p-4 ${
                    isTop3 ? 'border-primary/20' : 'border-border'
                  }`}
                >
                  {/* Rank */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                    {isTop3 ? (
                      <Trophy className={`h-6 w-6 ${medalColors[i]}`} />
                    ) : (
                      <span className="text-lg font-bold text-text-tertiary">
                        {rank}
                      </span>
                    )}
                  </div>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${entry.color}`}
                  >
                    {entry.initial}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-text-primary">
                      {entry.name}
                    </p>
                    <div className="mt-0.5 flex items-center gap-3 text-xs text-text-tertiary">
                      <span>{t('leaderboard.booksRead', { count: entry.booksRead })}</span>
                      <span>·</span>
                      <span>{t('leaderboard.pagesRead', { count: entry.pagesRead })}</span>
                    </div>
                  </div>

                  <span className="text-sm font-bold text-primary">
                    {t('leaderboard.rank', { rank })}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Recommendations */}
        {activeSection === 'recommendations' && (
          <div className="space-y-3">
            <h2 className="text-base font-bold text-text-primary">
              {t('recommendations.title')}
            </h2>
            {data.recommendations.map((rec, i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-xl border border-border bg-base-white p-4"
              >
                <BookCoverPlaceholder className="h-20 w-14 shrink-0" />
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-text-primary">{rec.title}</h3>
                  <p className="mt-0.5 text-xs text-text-secondary">{rec.author}</p>
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-text-tertiary">
                    <Star className="h-3 w-3" />
                    {t('recommendations.votedBy', { count: rec.votes })}
                  </p>
                </div>
                <button
                  type="button"
                  className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    rec.voted
                      ? 'bg-primary/10 text-primary'
                      : 'border border-border text-text-secondary hover:bg-border-light'
                  }`}
                >
                  {rec.voted ? t('recommendations.voted') : t('recommendations.vote')}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

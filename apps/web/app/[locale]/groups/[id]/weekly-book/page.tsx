'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import {
  Calendar,
  Clock,
  MapPin,
  Pencil,
  Settings,
  Users,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { BookCoverPlaceholder } from '../../../../../components/BookCoverPlaceholder';
import { Link } from '../../../../../i18n/navigation';

// ─── Mock Data ───────────────────────────────────────────────

interface GroupDetailData {
  name: string;
  memberCount: number;
  createdAt: string;
  book: {
    title: string;
    author: string;
    deadline: string;
    totalMembers: number;
    doneMembers: number;
  };
  meeting: {
    date: string;
    location: string;
    address: string;
    attendees: number;
  };
  members: { name: string; initial: string; color: string; isLeader?: boolean }[];
  comments: {
    name: string;
    initial: string;
    color: string;
    time: string;
    text: string;
  }[];
}

const MOCK_GROUPS: Record<string, GroupDetailData> = {
  'page-turners': {
    name: '서울 독서 모임',
    memberCount: 24,
    createdAt: '2023년 3월',
    book: {
      title: '데미안',
      author: '헤르만 헤세',
      deadline: '2월 15일',
      totalMembers: 18,
      doneMembers: 12,
    },
    meeting: {
      date: '2월 16일 (토) 오후 2:00',
      location: '강남역 스타벅스 리저브',
      address: '서울시 강남구 대해란로 123',
      attendees: 12,
    },
    members: [
      { name: 'John Doe', initial: 'J', color: 'bg-primary', isLeader: true },
      { name: '김민지', initial: '김', color: 'bg-orange-500' },
      { name: '박서준', initial: '박', color: 'bg-rose-500' },
    ],
    comments: [
      {
        name: '김민지',
        initial: '김',
        color: 'bg-orange-500',
        time: 'hours',
        text: '싱클레어가 데미안을 처음 만나는 장면이 정말 인상적이었어요. 운명적인 만남이라는 게 이런 건가 싶었습니다.',
      },
      {
        name: '박서준',
        initial: '박',
        color: 'bg-rose-500',
        time: 'yesterday',
        text: '자아를 찾아가는 여정이 제 20대 초반과 많이 닮았다고 느꼈어요. 모임에서 이야기 나눠보고 싶습니다!',
      },
      {
        name: '이수현',
        initial: '이',
        color: 'bg-emerald-500',
        time: 'days',
        text: '"새는 알에서 나오려고 투쟁한다" 이 문장이 계속 머릿속에 맴도네요. 다음 모임에서 이 부분에 대해 깊이 토론해보면 좋겠어요.',
      },
    ],
  },
  'mind-expanders': {
    name: '시야를 넓히는 독서',
    memberCount: 18,
    createdAt: '2024년 1월',
    book: {
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      deadline: '2월 20일',
      totalMembers: 14,
      doneMembers: 8,
    },
    meeting: {
      date: '2월 22일 (토) 오후 3:00',
      location: '합정 카페 꼼마',
      address: '서울시 마포구 양화로 12',
      attendees: 9,
    },
    members: [
      { name: 'John Doe', initial: 'J', color: 'bg-primary', isLeader: true },
      { name: '최유진', initial: '최', color: 'bg-violet-500' },
      { name: '정하늘', initial: '정', color: 'bg-sky-500' },
    ],
    comments: [
      {
        name: '최유진',
        initial: '최',
        color: 'bg-violet-500',
        time: 'hours',
        text: '인류의 역사를 이렇게 거시적으로 바라볼 수 있다니, 정말 흥미로운 관점이에요.',
      },
      {
        name: '정하늘',
        initial: '정',
        color: 'bg-sky-500',
        time: 'days',
        text: '농업 혁명이 인류에게 진정으로 이로웠는가에 대한 논의가 가장 인상 깊었습니다.',
      },
    ],
  },
};

// ─── Component ───────────────────────────────────────────────

export default function WeeklyBookPage() {
  const params = useParams();
  const groupId = params.id as string;
  const t = useTranslations('groupDetail');
  const [comment, setComment] = useState('');

  const group = MOCK_GROUPS[groupId] ?? MOCK_GROUPS['page-turners']!;
  const progressPercent = Math.round(
    (group.book.doneMembers / group.book.totalMembers) * 100,
  );
  const remainingMembers = group.memberCount - group.members.length;

  function getTimeLabel(time: string) {
    if (time === 'hours') return t('timeAgo.hours', { count: 2 });
    if (time === 'yesterday') return t('timeAgo.yesterday');
    return t('timeAgo.days', { count: 3 });
  }

  return (
    <div>
      {/* Hero Header */}
      <div className="bg-primary">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex items-start gap-5">
            {/* Group Icon */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/20 sm:h-20 sm:w-20">
              <Users className="h-8 w-8 text-white sm:h-10 sm:w-10" />
            </div>

            <div className="min-w-0 flex-1">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-white/70">
                <Link href="/groups" className="hover:text-white">
                  {t('breadcrumb')}
                </Link>
                <span>{'>'}</span>
                <span className="truncate text-white/90">{group.name}</span>
              </div>

              <h1 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                {group.name}
              </h1>

              <p className="mt-1.5 text-sm text-white/70">
                {t('members', { count: group.memberCount })}
                {' · '}
                {t('createdAt', { date: group.createdAt })}
              </p>
            </div>

            {/* Settings */}
            <button
              type="button"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* ─── Left Column ─── */}
          <div className="min-w-0 flex-1 space-y-8">
            {/* 현재 읽는 책 */}
            <section>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-text-primary">
                  {t('currentBook')}
                </h2>
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  {t('changeBook')}
                </button>
              </div>

              <Link
                href={`/groups/${groupId}/book`}
                className="mt-4 block rounded-xl border border-border bg-base-white p-5 transition-colors hover:border-primary/30"
              >
                <div className="flex gap-4">
                  <BookCoverPlaceholder className="h-28 w-20 shrink-0" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <h3 className="text-base font-bold text-text-primary">
                      {group.book.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {group.book.author}
                    </p>
                    <div className="flex items-center gap-1.5 text-sm text-primary">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>
                        {group.book.deadline}
                        까지 읽기
                      </span>
                    </div>

                    {/* Progress */}
                    <div className="pt-1">
                      <p className="text-xs text-text-secondary">
                        {t('groupProgress')}
                      </p>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-border-light">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <p className="mt-1 text-xs text-text-tertiary">
                        {t('progressStatus', {
                          total: group.book.totalMembers,
                          done: group.book.doneMembers,
                          percent: progressPercent,
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </section>

            {/* 책에 대한 코멘트 */}
            <section>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-text-primary">
                  {t('comments')}
                </h2>
                <span className="text-sm text-text-tertiary">
                  {t('commentCount', { count: group.comments.length })}
                </span>
              </div>

              {/* Comment Input */}
              <div className="mt-4 rounded-xl border border-border bg-base-white p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                    J
                  </div>
                  <div className="min-w-0 flex-1">
                    <input
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={t('commentPlaceholder')}
                      className="w-full border-none bg-transparent text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none"
                    />
                    <button
                      type="button"
                      className="mt-2 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary-hover"
                    >
                      {t('writeComment')}
                    </button>
                  </div>
                </div>
              </div>

              {/* Comments List */}
              <div className="mt-3 space-y-3">
                {group.comments.map((c, i) => (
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
          <div className="w-full space-y-6 lg:w-80">
            {/* 다음 모임 */}
            <div className="rounded-xl border border-border bg-base-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-text-primary">
                  {t('nextMeeting')}
                </h3>
                <button type="button" className="text-text-tertiary hover:text-text-primary">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2.5 text-sm text-text-primary">
                  <Calendar className="h-4 w-4 shrink-0 text-text-tertiary" />
                  <span>{group.meeting.date}</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-text-tertiary" />
                  <div>
                    <p className="text-text-primary">{group.meeting.location}</p>
                    <p className="text-xs text-text-tertiary">
                      {group.meeting.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-text-primary">
                  <Users className="h-4 w-4 shrink-0 text-text-tertiary" />
                  <span>
                    {t('attendees', { count: group.meeting.attendees })}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="mt-5 w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
              >
                {t('attend')}
              </button>
            </div>

            {/* 멤버 */}
            <div className="rounded-xl border border-border bg-base-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-text-primary">
                  {t('membersTitle')}
                </h3>
                <span className="text-xs text-text-tertiary">
                  {group.memberCount}명
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {group.members.map((m, i) => (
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
                      {m.isLeader && (
                        <p className="text-xs text-primary">{t('leader')}</p>
                      )}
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
    </div>
  );
}

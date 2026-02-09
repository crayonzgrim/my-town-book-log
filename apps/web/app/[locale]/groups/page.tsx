'use client';

import { useState } from 'react';
import {
  BookOpen,
  Brain,
  Coffee,
  Feather,
  Globe,
  Heart,
  Lightbulb,
  Plus,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { GroupCard } from '../../../components/GroupCard';
import { JoinGroupDialog } from '../../../components/JoinGroupDialog';
import { Link } from '../../../i18n/navigation';

type CategoryKey = 'all' | 'fiction' | 'nonFiction' | 'selfHelp' | 'sciFi' | 'classics';

interface GroupConfig {
  id: string;
  icon: typeof BookOpen;
  iconBg: string;
  iconColor: string;
  memberCount: number;
  currentBook?: string;
  joined: boolean;
  category: CategoryKey;
  location?: { ko: string; en: string };
}

// 내 그룹 (가입한 그룹)
const MY_GROUPS: GroupConfig[] = [
  {
    id: 'page-turners',
    icon: BookOpen,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    memberCount: 128,
    currentBook: '1984 - George Orwell',
    joined: true,
    category: 'fiction',
    location: { ko: '서울 강남구', en: 'Gangnam, Seoul' },
  },
  {
    id: 'mind-expanders',
    icon: Brain,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    memberCount: 85,
    currentBook: 'Sapiens - Yuval Noah Harari',
    joined: true,
    category: 'nonFiction',
    location: { ko: '서울 마포구', en: 'Mapo, Seoul' },
  },
];

// 추천 그룹 (지역 기반)
const RECOMMENDED_GROUPS: GroupConfig[] = [
  {
    id: 'creative-writers',
    icon: Feather,
    iconBg: 'bg-pink-50',
    iconColor: 'text-pink-600',
    memberCount: 62,
    currentBook: 'On Writing - Stephen King',
    joined: false,
    category: 'selfHelp',
    location: { ko: '서울 종로구', en: 'Jongno, Seoul' },
  },
  {
    id: 'future-readers',
    icon: Rocket,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    memberCount: 94,
    currentBook: 'Dune - Frank Herbert',
    joined: false,
    category: 'sciFi',
    location: { ko: '서울 서초구', en: 'Seocho, Seoul' },
  },
  {
    id: 'growth-mindset',
    icon: Lightbulb,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    memberCount: 156,
    currentBook: 'Atomic Habits - James Clear',
    joined: false,
    category: 'selfHelp',
    location: { ko: '서울 성동구', en: 'Seongdong, Seoul' },
  },
  {
    id: 'classic-lovers',
    icon: Sparkles,
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-600',
    memberCount: 73,
    currentBook: 'Pride and Prejudice - Jane Austen',
    joined: false,
    category: 'classics',
    location: { ko: '서울 용산구', en: 'Yongsan, Seoul' },
  },
  {
    id: 'romance-readers',
    icon: Heart,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-500',
    memberCount: 108,
    currentBook: 'Normal People - Sally Rooney',
    joined: false,
    category: 'fiction',
    location: { ko: '서울 강남구', en: 'Gangnam, Seoul' },
  },
  {
    id: 'global-bookworms',
    icon: Globe,
    iconBg: 'bg-sky-50',
    iconColor: 'text-sky-600',
    memberCount: 45,
    currentBook: 'The Vegetarian - Han Kang',
    joined: false,
    category: 'fiction',
    location: { ko: '서울 마포구', en: 'Mapo, Seoul' },
  },
  {
    id: 'cafe-readers',
    icon: Coffee,
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-600',
    memberCount: 37,
    currentBook: 'Klara and the Sun - Kazuo Ishiguro',
    joined: false,
    category: 'fiction',
    location: { ko: '서울 송파구', en: 'Songpa, Seoul' },
  },
];

const CATEGORIES: CategoryKey[] = [
  'all',
  'fiction',
  'nonFiction',
  'selfHelp',
  'sciFi',
  'classics',
];

const GROUP_NAMES: Record<string, { ko: string; en: string; descKo: string; descEn: string }> = {
  'page-turners': {
    ko: '책장을 넘기는 사람들',
    en: 'Page Turners',
    descKo: '매달 한 권의 소설을 선정하여 함께 읽고 깊이 있는 토론을 나눕니다.',
    descEn: 'We pick one novel each month and dive into deep discussions together.',
  },
  'mind-expanders': {
    ko: '시야를 넓히는 독서',
    en: 'Mind Expanders',
    descKo: '논픽션과 교양서를 통해 새로운 관점과 지식을 탐구하는 모임입니다.',
    descEn: 'Exploring new perspectives and knowledge through non-fiction and essays.',
  },
  'creative-writers': {
    ko: '글쓰기 모임',
    en: 'Creative Writers Circle',
    descKo: '글쓰기와 창작에 관심 있는 사람들이 함께 책을 읽고 영감을 나눕니다.',
    descEn: 'A group for aspiring writers who read together and share inspiration.',
  },
  'future-readers': {
    ko: 'SF/판타지 탐험대',
    en: 'Future Readers',
    descKo: 'SF와 판타지 장르를 좋아하는 독서가들이 모여 상상의 세계를 탐험합니다.',
    descEn: 'Sci-fi and fantasy lovers exploring imaginative worlds together.',
  },
  'growth-mindset': {
    ko: '성장 마인드셋',
    en: 'Growth Mindset',
    descKo: '자기계발서와 비즈니스 도서를 통해 함께 성장하는 독서 모임입니다.',
    descEn: 'Growing together through self-help and business books.',
  },
  'classic-lovers': {
    ko: '고전문학 사랑',
    en: 'Classic Lovers',
    descKo: '시대를 초월한 명작들을 함께 읽으며 문학의 깊이를 느끼는 모임입니다.',
    descEn: 'Appreciating the depth of timeless literary masterpieces together.',
  },
  'romance-readers': {
    ko: '로맨스 독서회',
    en: 'Romance Readers',
    descKo: '로맨스 소설을 함께 읽고 감상을 나누는 따뜻한 독서 모임입니다.',
    descEn: 'A warm book club for reading and discussing romance novels together.',
  },
  'global-bookworms': {
    ko: '세계문학 탐험',
    en: 'Global Bookworms',
    descKo: '세계 각국의 문학 작품을 함께 읽으며 다양한 문화를 경험합니다.',
    descEn: 'Experience diverse cultures through world literature from around the globe.',
  },
  'cafe-readers': {
    ko: '카페 독서 모임',
    en: 'Cafe Readers',
    descKo: '매주 카페에서 만나 책을 읽고 이야기를 나누는 오프라인 모임입니다.',
    descEn: 'Weekly offline meetups at cafes to read and discuss books together.',
  },
};

function getGroupInfo(id: string, isKo: boolean) {
  const info = GROUP_NAMES[id];
  return {
    name: isKo ? (info?.ko ?? id) : (info?.en ?? id),
    description: isKo ? (info?.descKo ?? '') : (info?.descEn ?? ''),
  };
}

export default function GroupsPage() {
  const t = useTranslations('groups');
  const locale = useLocale();
  const isKo = locale === 'ko';
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [selectedGroup, setSelectedGroup] = useState<GroupConfig | null>(null);

  const filteredRecommended =
    activeCategory === 'all'
      ? RECOMMENDED_GROUPS
      : RECOMMENDED_GROUPS.filter((g) => g.category === activeCategory);

  const renderGroupCard = (group: GroupConfig, clickable: boolean) => {
    const IconComponent = group.icon;
    const { name, description } = getGroupInfo(group.id, isKo);

    return (
      <GroupCard
        key={group.id}
        id={group.id}
        icon={
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${group.iconBg}`}
          >
            <IconComponent className={`h-5 w-5 ${group.iconColor}`} />
          </div>
        }
        name={name}
        description={description}
        memberCount={t('memberCount', { count: group.memberCount })}
        currentBook={group.currentBook}
        currentBookLabel={t('currentlyReading')}
        location={group.location ? (isKo ? group.location.ko : group.location.en) : undefined}
        joined={group.joined}
        joinLabel={t('joinGroup')}
        joinedLabel={t('joined')}
        onClick={clickable ? () => setSelectedGroup(group) : undefined}
      />
    );
  };

  const selectedInfo = selectedGroup ? getGroupInfo(selectedGroup.id, isKo) : null;

  return (
    <div>
      {/* Hero */}
      <div className="bg-primary">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                {t('title')}
              </h1>
              <p className="mt-2 text-sm text-white/80 sm:text-base">
                {t('subtitle')}
              </p>
            </div>
            <Link
              href="/groups/create-group"
              className="hidden items-center gap-1.5 rounded-lg bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30 sm:flex"
            >
              <Plus className="h-4 w-4" />
              {t('createGroup')}
            </Link>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Mobile create button */}
        <Link
          href="/groups/create-group"
          className="mb-8 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-primary/40 bg-primary/5 px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10 sm:hidden"
        >
          <Plus className="h-4 w-4" />
          {t('createGroup')}
        </Link>

        {/* 내 그룹 */}
        <section>
          <h2 className="text-lg font-bold text-text-primary">
            {t('myGroups')}
          </h2>
          {MY_GROUPS.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {MY_GROUPS.map((g) => renderGroupCard(g, false))}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-border bg-base-white px-6 py-10 text-center">
              <p className="text-sm text-text-tertiary">
                {t('myGroupsEmpty')}
              </p>
            </div>
          )}
        </section>

        {/* Divider */}
        <hr className="my-10 border-border-light" />

        {/* 추천 그룹 */}
        <section>
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-lg font-bold text-text-primary">
                {t('recommendedGroups')}
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                {t('recommendedSubtitle')}
              </p>
            </div>
          </div>

          {/* Category filter */}
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-base-white text-text-secondary hover:bg-border-light'
                }`}
              >
                {t(`categories.${cat}`)}
              </button>
            ))}
          </div>

          {/* Recommended groups grid */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {filteredRecommended.map((g) => renderGroupCard(g, true))}
          </div>
        </section>
      </main>

      {/* 가입 다이얼로그 */}
      <JoinGroupDialog
        open={!!selectedGroup}
        onClose={() => setSelectedGroup(null)}
        groupName={selectedInfo?.name ?? ''}
        description={selectedInfo?.description ?? ''}
        memberCount={selectedGroup?.memberCount ?? 0}
        currentBook={selectedGroup?.currentBook}
      />
    </div>
  );
}

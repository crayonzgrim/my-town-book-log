'use client';

import { useRef, useState } from 'react';
import {
  Calendar,
  Clock,
  Image as ImageIcon,
  MapPin,
  Search,
  Upload,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '../../../../i18n/navigation';

export default function CreateGroupPage() {
  const t = useTranslations('createGroup');
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string | null>(null);
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [bookSearch, setBookSearch] = useState('');
  const [deadline, setDeadline] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const [meetingPlace, setMeetingPlace] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API 연동
    router.push('/groups');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">
        {t('title')}
      </h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-10">
        {/* 기본 정보 */}
        <section className="space-y-5">
          <h2 className="text-base font-bold text-text-primary">
            {t('basicInfo')}
          </h2>

          {/* 이미지 업로드 */}
          <div className="flex items-start gap-4">
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-border bg-border-light"
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
              }}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Group"
                  className="h-full w-full rounded-xl object-cover"
                />
              ) : (
                <ImageIcon className="h-8 w-8 text-text-tertiary" />
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text-primary transition-colors hover:bg-border-light"
              >
                <Upload className="h-4 w-4" />
                {t('imageUpload')}
              </button>
              <p className="mt-1.5 text-xs text-text-tertiary">
                {t('imageHint')}
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </div>

          {/* 그룹 이름 */}
          <div>
            <label
              htmlFor="group-name"
              className="mb-1.5 block text-sm font-medium text-text-primary"
            >
              {t('groupNameRequired')}
            </label>
            <input
              id="group-name"
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder={t('groupNamePlaceholder')}
              required
              className="w-full rounded-lg border border-border bg-base-white px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none"
            />
          </div>

          {/* 그룹 소개 */}
          <div>
            <label
              htmlFor="group-desc"
              className="mb-1.5 block text-sm font-medium text-text-primary"
            >
              {t('groupDescription')}
            </label>
            <textarea
              id="group-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('groupDescriptionPlaceholder')}
              rows={4}
              className="w-full resize-none rounded-lg border border-border bg-base-white px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none"
            />
          </div>
        </section>

        {/* 함께 읽을 책 */}
        <section className="space-y-5">
          <h2 className="text-base font-bold text-text-primary">
            {t('bookToRead')}
          </h2>

          {/* 도서 선택 */}
          <div>
            <label
              htmlFor="book-search"
              className="mb-1.5 block text-sm font-medium text-text-primary"
            >
              {t('bookSelect')}
            </label>
            <div className="relative">
              <input
                id="book-search"
                type="text"
                value={bookSearch}
                onChange={(e) => setBookSearch(e.target.value)}
                placeholder={t('bookSearchPlaceholder')}
                className="w-full rounded-lg border border-border bg-base-white py-2.5 pl-4 pr-10 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none"
              />
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
            </div>
          </div>

          {/* 읽기 마감일 */}
          <div>
            <label
              htmlFor="deadline"
              className="mb-1.5 block text-sm font-medium text-text-primary"
            >
              {t('readDeadline')}
            </label>
            <div className="relative w-full sm:w-56">
              <input
                id="deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full appearance-none rounded-lg border border-border bg-base-white py-2.5 pl-4 pr-10 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none [&::-webkit-calendar-picker-indicator]:opacity-0"
              />
              <Calendar className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
              {!deadline && (
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-text-tertiary">
                  {t('datePlaceholder')}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* 오프라인 모임 (선택) */}
        <section className="space-y-5">
          <h2 className="text-base font-bold text-text-primary">
            {t('offlineMeeting')}
          </h2>

          {/* 모임 날짜 + 시간 */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label
                htmlFor="meeting-date"
                className="mb-1.5 block text-sm font-medium text-text-primary"
              >
                {t('meetingDate')}
              </label>
              <div className="relative">
                <input
                  id="meeting-date"
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-border bg-base-white py-2.5 pl-4 pr-10 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none [&::-webkit-calendar-picker-indicator]:opacity-0"
                />
                <Calendar className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
                {!meetingDate && (
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-text-tertiary">
                    {t('datePlaceholder')}
                  </span>
                )}
              </div>
            </div>
            <div className="flex-1">
              <label
                htmlFor="meeting-time"
                className="mb-1.5 block text-sm font-medium text-text-primary"
              >
                {t('meetingTime')}
              </label>
              <div className="relative">
                <input
                  id="meeting-time"
                  type="time"
                  value={meetingTime}
                  onChange={(e) => setMeetingTime(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-border bg-base-white py-2.5 pl-4 pr-10 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none [&::-webkit-calendar-picker-indicator]:opacity-0"
                />
                <Clock className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
                {!meetingTime && (
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-text-tertiary">
                    {t('timePlaceholder')}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 모임 장소 */}
          <div>
            <label
              htmlFor="meeting-place"
              className="mb-1.5 block text-sm font-medium text-text-primary"
            >
              {t('meetingPlace')}
            </label>
            <div className="relative">
              <input
                id="meeting-place"
                type="text"
                value={meetingPlace}
                onChange={(e) => setMeetingPlace(e.target.value)}
                placeholder={t('meetingPlacePlaceholder')}
                className="w-full rounded-lg border border-border bg-base-white py-2.5 pl-4 pr-10 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none"
              />
              <MapPin className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
            </div>
          </div>
        </section>

        {/* 하단 버튼 */}
        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/groups"
            className="rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-border-light"
          >
            {t('cancel')}
          </Link>
          <button
            type="submit"
            disabled={!groupName.trim()}
            className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-50"
          >
            {t('submit')}
          </button>
        </div>
      </form>
    </div>
  );
}

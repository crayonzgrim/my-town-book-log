'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

interface JoinGroupDialogProps {
  open: boolean;
  onClose: () => void;
  groupName: string;
  description: string;
  memberCount: number;
  currentBook?: string;
  fee?: string;
}

export function JoinGroupDialog({
  open,
  onClose,
  groupName,
  description,
  memberCount,
  currentBook,
  fee,
}: JoinGroupDialogProps) {
  const t = useTranslations('joinGroupDialog');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [intro, setIntro] = useState('');

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open) {
      setIntro('');
      el.showModal();
    } else {
      el.close();
    }
  }, [open]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    el.addEventListener('cancel', handleCancel);
    return () => el.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  const handleJoin = () => {
    // TODO: API 연동
    onClose();
  };

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className="m-auto w-full max-w-lg rounded-2xl border-none bg-base-white p-0 shadow-xl backdrop:bg-black/40"
    >
      <div className="px-7 py-8">
        {/* 제목 */}
        <h2 className="text-xl font-bold text-text-primary">
          {t('title', { name: groupName })}
        </h2>

        {/* 설명 */}
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {description}
        </p>

        {/* 정보 목록 */}
        <ul className="mt-6 space-y-2.5">
          <li className="flex items-center gap-2.5 text-sm text-text-primary">
            <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
            {t('memberCount', { count: memberCount })}
          </li>
          {currentBook && (
            <li className="flex items-center gap-2.5 text-sm text-text-primary">
              <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
              {t('thisMonthBook', { book: currentBook })}
            </li>
          )}
          <li className="flex items-center gap-2.5 text-sm text-text-primary">
            <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
            {t('fee', { amount: fee ?? t('free') })}
          </li>
        </ul>

        {/* 자기소개 */}
        <div className="mt-8">
          <label
            htmlFor="join-intro"
            className="block text-sm font-medium text-text-primary"
          >
            {t('introLabel')}
          </label>
          <textarea
            id="join-intro"
            value={intro}
            onChange={(e) => setIntro(e.target.value)}
            placeholder={t('introPlaceholder')}
            rows={4}
            className="mt-2 w-full resize-none rounded-lg border border-border bg-base-white px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* 하단 버튼 */}
      <div className="flex items-center justify-end gap-3 border-t border-border-light px-7 py-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-border px-5 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-border-light"
        >
          {t('cancel')}
        </button>
        <button
          type="button"
          onClick={handleJoin}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          {t('join')}
        </button>
      </div>
    </dialog>
  );
}

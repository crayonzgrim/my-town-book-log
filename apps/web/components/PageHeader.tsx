"use client";

import { Link, useRouter } from "../i18n/navigation";

interface PageHeaderProps {
  title: string;
  count?: number;
  countLabel?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function PageHeader({
  title,
  count,
  countLabel,
  actionLabel,
  actionHref,
  onAction,
}: PageHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-text-primary transition-colors hover:bg-base-white"
          aria-label="Go back"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-text-primary sm:text-2xl">
          {title}
        </h1>
        {actionLabel && actionHref && (
          <Link
            href={actionHref}
            className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
          >
            {actionLabel}
          </Link>
        )}
        {actionLabel && !actionHref && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
          >
            {actionLabel}
          </button>
        )}
      </div>

      {count !== undefined && countLabel && (
        <span className="text-sm text-text-secondary">{countLabel}</span>
      )}
    </div>
  );
}

function ArrowLeftIcon({ className }: { className?: string }) {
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
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

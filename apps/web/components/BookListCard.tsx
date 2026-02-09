import { type ReactNode } from 'react';
import { Link } from '../i18n/navigation';

interface BookListCardProps {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
  bookCountLabel: string;
}

export function BookListCard({
  id,
  icon,
  title,
  description,
  bookCountLabel
}: BookListCardProps) {
  return (
    <Link
      href={`/book-lists/${id}`}
      className="flex flex-col gap-3 rounded-xl border border-border bg-base-white p-5 transition-colors hover:border-primary/30"
    >
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="flex-1 text-sm font-semibold text-text-primary">
          {title}
        </h3>
      </div>
      <p className="line-clamp-2 text-xs text-text-secondary sm:text-sm">
        {description}
      </p>
      <span className="text-xs font-medium text-text-tertiary">
        {bookCountLabel}
      </span>
    </Link>
  );
}

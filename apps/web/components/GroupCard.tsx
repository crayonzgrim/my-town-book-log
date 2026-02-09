import { type ReactNode } from 'react';
import { MapPin, Users } from 'lucide-react';
import { Link } from '../i18n/navigation';

interface GroupCardProps {
  id: string;
  icon: ReactNode;
  name: string;
  description: string;
  memberCount: string;
  currentBook?: string;
  currentBookLabel: string;
  location?: string;
  joined?: boolean;
  joinLabel: string;
  joinedLabel: string;
  onClick?: () => void;
}

export function GroupCard({
  id,
  icon,
  name,
  description,
  memberCount,
  currentBook,
  currentBookLabel,
  location,
  joined = false,
  joinLabel,
  joinedLabel,
  onClick,
}: GroupCardProps) {
  const cardClassName =
    'flex flex-col gap-3 rounded-xl border border-border bg-base-white p-5 transition-colors hover:border-primary/30';

  const content = (
    <>
      {/* Header */}
      <div className="flex items-start gap-3">
        {icon}
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-text-primary">
            {name}
          </h3>
          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-text-tertiary">
            <span className="flex items-center gap-0.5">
              <Users className="h-3 w-3" />
              {memberCount}
            </span>
            {location && (
              <span className="flex items-center gap-0.5">
                <MapPin className="h-3 w-3" />
                {location}
              </span>
            )}
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            joined
              ? 'bg-primary/10 text-primary'
              : 'bg-base text-text-secondary'
          }`}
        >
          {joined ? joinedLabel : joinLabel}
        </span>
      </div>

      {/* Description */}
      <p className="line-clamp-2 text-xs text-text-secondary sm:text-sm">
        {description}
      </p>

      {/* Currently reading */}
      {currentBook && (
        <div className="rounded-lg bg-base px-3 py-2">
          <span className="text-[10px] font-medium uppercase tracking-wide text-text-tertiary">
            {currentBookLabel}
          </span>
          <p className="mt-0.5 truncate text-xs font-medium text-text-primary">
            {currentBook}
          </p>
        </div>
      )}
    </>
  );

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onClick();
        }}
        className={`${cardClassName} cursor-pointer`}
      >
        {content}
      </div>
    );
  }

  return (
    <Link href={`/groups/${id}`} className={cardClassName}>
      {content}
    </Link>
  );
}

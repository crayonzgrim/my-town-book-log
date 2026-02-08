import { BookIcon } from "./icons";

interface BookCoverPlaceholderProps {
  className?: string;
}

export function BookCoverPlaceholder({ className }: BookCoverPlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg border border-border bg-base ${className}`}
    >
      <BookIcon className="h-10 w-10 text-text-tertiary" />
    </div>
  );
}

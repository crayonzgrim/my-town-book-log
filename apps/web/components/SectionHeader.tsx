import { useTranslations } from "next-intl";
import { Link } from "../i18n/navigation";

interface SectionHeaderProps {
  title: string;
  moreHref?: string;
}

export function SectionHeader({ title, moreHref }: SectionHeaderProps) {
  const t = useTranslations("common");

  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-bold text-text-primary">{title}</h2>
      {moreHref && (
        <Link
          href={moreHref}
          className="text-sm font-medium text-primary hover:text-primary-hover"
        >
          {t("more")}
        </Link>
      )}
    </div>
  );
}

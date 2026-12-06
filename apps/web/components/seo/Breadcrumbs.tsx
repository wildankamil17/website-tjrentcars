import Link from "next/link";

export interface BreadcrumbItem {
  name: string;
  item: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="bg-brand-50 border-b border-brand-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-brand-600 overflow-x-auto">
        <Link
          href="/"
          className="hover:text-brand-950 transition-colors shrink-0 py-0.5"
        >
          Beranda
        </Link>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <div key={item.item} className="flex items-center gap-2 shrink-0">
              <span aria-hidden="true" className="text-brand-400">
                /
              </span>
              {isLast ? (
                <span
                  aria-current="page"
                  className="font-semibold text-brand-950 truncate max-w-[220px] sm:max-w-md"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.item}
                  className="hover:text-brand-950 transition-colors py-0.5"
                >
                  {item.name}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

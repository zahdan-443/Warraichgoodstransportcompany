import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface BreadcrumbTrailItem {
  labelEn: string;
  labelUr: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbTrailItem[];
  variant?: 'light' | 'dark';
  embedded?: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  variant = 'light',
  embedded = false,
}) => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const isDark = variant === 'dark';
  const navClass = embedded
    ? `flex flex-wrap items-center gap-1.5 text-xs ${isUrdu ? 'font-urdu' : 'font-sans'} ${
        isDark ? 'text-slate-300' : 'text-slate-600'
      }`
    : `w-full border-b ${
        isDark
          ? 'bg-slate-950 border-slate-800 text-slate-300'
          : 'bg-white border-slate-200/80 text-slate-600'
      }`;

  const trailContent = (
    <ol className={`flex flex-wrap items-center gap-1.5 text-xs ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const label = isUrdu ? item.labelUr : item.labelEn;
        return (
          <li key={`${item.labelEn}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight
                className={`w-3.5 h-3.5 flex-shrink-0 ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                } ${isUrdu ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            )}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={`inline-flex min-h-[44px] items-center break-words transition-colors hover:underline underline-offset-4 ${
                  isDark ? 'hover:text-amber-400' : 'hover:text-blue-700'
                }`}
              >
                {label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={
                  isDark
                    ? 'text-amber-400 font-semibold'
                    : 'text-slate-900 font-semibold'
                }
              >
                {label}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );

  if (embedded) {
    return (
      <nav aria-label="Breadcrumb" dir={isUrdu ? 'rtl' : 'ltr'} className={`${navClass} mb-5`}>
        {trailContent}
      </nav>
    );
  }

  return (
    <nav aria-label="Breadcrumb" dir={isUrdu ? 'rtl' : 'ltr'} className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        {trailContent}
      </div>
    </nav>
  );
};

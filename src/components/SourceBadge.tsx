import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { SOURCE_MAP } from '../data/sources';

interface SourceBadgeProps {
  ids: string[];
  className?: string;
}

export function SourceBadge({ ids, className = '' }: SourceBadgeProps) {
  if (!ids.length) return null;

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {ids.map((id) => {
        const ref = SOURCE_MAP[id];
        return (
          <Link
            key={id}
            to={`/sources#${id}`}
            title={ref ? `${ref.title} — ${ref.institution}` : `View source ${id}`}
            className="inline-flex items-center gap-1 rounded-sm border border-[#C5A15B]/45 bg-[#C5A15B]/10 px-2 py-0.5 text-[11px] font-medium tracking-wider text-[#10291F] transition-colors hover:border-[#C5A15B] hover:bg-[#10291F] hover:text-[#F5F1E8]"
          >
            <BookOpen className="h-3 w-3 shrink-0" />
            <span>{id}</span>
          </Link>
        );
      })}
    </div>
  );
}

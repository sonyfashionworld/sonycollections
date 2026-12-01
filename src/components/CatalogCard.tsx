import { useState } from 'react';
import { Scissors } from 'lucide-react';
import type { CatalogItem } from '../data/catalog';

interface CatalogCardProps {
  item: CatalogItem;
  onViewRef: (item: CatalogItem) => void;
  onBookItem: (itemTitle: string) => void;
}

export function CatalogCard({ item, onViewRef, onBookItem }: CatalogCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white border border-[#E2DDD5] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(74,18,18,0.06)] hover:shadow-[0_14px_32px_rgba(74,18,18,0.1)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F2EE]">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover ${item.imageFocus ?? 'object-center'} transition-transform duration-300 group-hover:scale-[1.03]`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#F4F2EE] via-[#EFECE6] to-[#E8E1D5] text-[#6E1E1E]">
            <Scissors className="w-8 h-8 mb-2 opacity-75" aria-hidden="true" />
            <span className="font-serif text-lg font-semibold text-center text-[#1A1A1A]">
              {item.title}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-xs text-[#666666] mb-1.5 font-medium">
          <span>{item.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{item.shortTag}</span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-[#1A1A1A] mb-2 leading-snug">
          {item.title}
        </h3>

        <p className="text-sm text-[#666666] leading-relaxed mb-5 flex-grow">
          {item.description}
        </p>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onViewRef(item)}
            className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#F4F2EE] text-[#1A1A1A] border border-[#E2DDD5] text-sm font-semibold hover:bg-[#E9E4DC] active:scale-[0.98] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1E1E]"
          >
            View Ref
          </button>
          <button
            type="button"
            onClick={() => onBookItem(item.title)}
            className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#6E1E1E] text-white text-sm font-semibold hover:bg-[#4A1212] active:scale-[0.98] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7BE49]"
          >
            Book Fitting
          </button>
        </div>
      </div>
    </article>
  );
}

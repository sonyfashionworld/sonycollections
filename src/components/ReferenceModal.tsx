import { useEffect, useState } from 'react';
import { CalendarCheck, Scissors, X } from 'lucide-react';
import type { CatalogItem } from '../data/catalog';

interface ReferenceModalProps {
  item: CatalogItem | null;
  onClose: () => void;
  onBookItem: (itemTitle: string) => void;
}

export function ReferenceModal({ item, onClose, onBookItem }: ReferenceModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-design-title"
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl border border-[#E2DDD5] max-h-[90dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center bg-white">
          <span className="w-10 h-1.5 rounded-full bg-[#D8D2C8]" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close reference preview"
          className="absolute top-3.5 right-3.5 z-10 min-h-[44px] min-w-[44px] rounded-full bg-white/95 text-[#1A1A1A] border border-[#E2DDD5] shadow-md flex items-center justify-center hover:bg-[#F4F2EE] active:scale-[0.96] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1E1E]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="overflow-y-auto flex-1">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#F4F2EE]">
            {!imgError ? (
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className={`w-full h-full object-cover ${item.imageFocus ?? 'object-center'}`}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#F4F2EE] to-[#E8E1D5] text-[#6E1E1E]">
                <Scissors className="w-10 h-10 mb-2 opacity-75" aria-hidden="true" />
                <span className="font-serif text-xl font-semibold text-[#1A1A1A]">
                  {item.title}
                </span>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-[#666666] font-medium mb-2">
              <span>{item.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.shortTag}</span>
            </div>

            <h3
              id="modal-design-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#4A1212] mb-3"
            >
              {item.title}
            </h3>

            <p className="text-sm sm:text-base text-[#555555] leading-relaxed mb-5">
              {item.description}
            </p>

            <div className="border-t border-[#E2DDD5] pt-4">
              <p className="text-xs font-semibold text-[#1A1A1A] mb-2">
                Available Customizations
              </p>
              <ul className="space-y-1.5 text-sm text-[#555555]">
                {item.styles.map((style) => (
                  <li key={style} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6E1E1E] shrink-0" aria-hidden="true" />
                    <span>{style}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="p-4 sm:px-7 sm:py-5 border-t border-[#E2DDD5] bg-[#FDFBF7] pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => onBookItem(item.title)}
            className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#F7BE49] hover:bg-[#e5ab37] text-[#1A1A1A] font-bold text-base flex items-center justify-center gap-2.5 shadow-sm active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1E1E]"
          >
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
            <span>Book Fitting for this Item</span>
          </button>
        </div>
      </div>
    </div>
  );
}

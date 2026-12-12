import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import type { LocalizedGalleryItem } from '../data/translations';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { EDITORIAL_EASE, useMotionSafe } from '../hooks/useMotionSafe';

interface LightboxModalProps {
  item: LocalizedGalleryItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const { t } = useLanguage();
  const { prefersReducedMotion } = useMotionSafe();

  useModalBehavior(Boolean(item), onClose);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A17]/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl border border-[#596447]/65 bg-[#20231F] p-3 sm:p-4"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.a11y.closeLightbox}
              className="absolute top-5 right-5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#596447]/60 bg-[#20231F]/85 text-[#F2F0E8] transition-colors hover:bg-[#394331]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <img
              src={item.image.src}
              alt={item.image.alt}
              width={item.image.width}
              height={item.image.height}
              className="max-h-[72vh] w-full bg-[#181A17] object-contain"
            />

            <figcaption className="flex flex-col justify-between gap-2 pt-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.26em] text-[#596447] uppercase">
                  {item.tag}
                </p>
                <p className="font-editorial mt-1 text-2xl text-[#F2F0E8]">{item.title}</p>
              </div>
              <p className="max-w-md text-xs leading-relaxed font-light text-[#D8D2BE]/80 sm:text-right">
                {item.caption}
              </p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

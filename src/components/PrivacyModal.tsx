import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { EDITORIAL_EASE, useMotionSafe } from '../hooks/useMotionSafe';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  const { t } = useLanguage();
  const { prefersReducedMotion } = useMotionSafe();

  useModalBehavior(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A17]/88 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#596447]/65 bg-[#20231F] p-7 text-[#F2F0E8] sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.a11y.closePrivacyModal}
              className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D8D2BE]/20 text-[#D8D2BE] transition-colors hover:border-[#596447] hover:bg-[#394331]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <p className="text-[10px] font-semibold tracking-[0.28em] text-[#596447] uppercase">
              {t.privacyModal.eyebrow}
            </p>
            <h3
              id="privacy-modal-title"
              className="font-editorial mt-2 text-3xl font-medium tracking-[0.04em] uppercase"
            >
              {t.privacyModal.title}
            </h3>

            <div className="mt-6 space-y-4 border-t border-[#596447]/35 pt-6 text-sm leading-relaxed font-light text-[#D8D2BE]/80">
              {t.privacyModal.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

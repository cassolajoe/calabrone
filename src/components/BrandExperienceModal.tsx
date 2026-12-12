import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { EDITORIAL_EASE, useMotionSafe } from '../hooks/useMotionSafe';
import { BrandLogo } from './BrandLogo';
import { EditorialButton } from './EditorialButton';

interface BrandExperienceModalProps {
  isOpen: boolean;
  prefilledSubject?: string;
  onClose: () => void;
}

interface ModalBodyProps {
  prefilledSubject: string;
  onClose: () => void;
}

function BrandExperienceModalBody({ prefilledSubject, onClose }: ModalBodyProps) {
  const { t } = useLanguage();
  const { prefersReducedMotion } = useMotionSafe();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState<'appassionato' | 'horeca' | 'partner'>('appassionato');
  const [message, setMessage] = useState(
    prefilledSubject ? t.contactModal.prefilledMessage(prefilledSubject) : ''
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EDITORIAL_EASE }}
      onClick={(e) => e.stopPropagation()}
      className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#596447]/65 bg-[#20231F] p-7 text-[#F2F0E8] shadow-2xl sm:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t.a11y.closeContactModal}
        className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D8D2BE]/20 text-[#D8D2BE] transition-colors hover:border-[#A58A58] hover:text-[#A58A58]"
      >
        <X className="h-4 w-4" strokeWidth={1.6} />
      </button>

      <BrandLogo size="sm" interactive={false} />

      {submitted ? (
        <div className="mt-8 border-t border-[#596447]/35 pt-8">
          <div className="inline-flex h-11 w-11 items-center justify-center border border-[#596447] bg-[#394331] text-[#D8D2BE]">
            <Check className="h-5 w-5" strokeWidth={1.6} />
          </div>
          <h3
            id="world-modal-title"
            className="font-editorial mt-5 text-3xl font-medium tracking-[0.04em] uppercase"
          >
            {t.contactModal.successTitle}
          </h3>
          <p className="mt-3 text-sm leading-relaxed font-light text-[#D8D2BE]/80">
            {t.contactModal.successBody}
          </p>
          <div className="mt-8">
            <EditorialButton variant="secondary" onClick={onClose}>
              {t.contactModal.successButton}
            </EditorialButton>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-7 border-t border-[#596447]/35 pt-7">
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[#596447] uppercase">
            {t.contactModal.eyebrow}
          </p>
          <h3
            id="world-modal-title"
            className="font-editorial mt-2 text-3xl font-medium tracking-[0.04em] uppercase"
          >
            {t.contactModal.title}
          </h3>
          <p className="mt-2 text-sm font-light text-[#D8D2BE]/75">{t.contactModal.subtitle}</p>

          <div className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-[10px] tracking-[0.22em] text-[#D8D2BE]/75 uppercase"
              >
                {t.contactModal.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contactModal.namePlaceholder}
                className="w-full border border-[#596447]/40 bg-[#181A17] px-4 py-3 text-sm text-[#F2F0E8] placeholder:text-[#D8D2BE]/35 focus:border-[#596447] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-[10px] tracking-[0.22em] text-[#D8D2BE]/75 uppercase"
              >
                {t.contactModal.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contactModal.emailPlaceholder}
                className="w-full border border-[#596447]/40 bg-[#181A17] px-4 py-3 text-sm text-[#F2F0E8] placeholder:text-[#D8D2BE]/35 focus:border-[#596447] focus:outline-none"
              />
            </div>

            <div>
              <span className="mb-1.5 block text-[10px] tracking-[0.22em] text-[#D8D2BE]/75 uppercase">
                {t.contactModal.interestLabel}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {t.contactModal.profiles.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setProfile(option.id)}
                    className={`cursor-pointer border py-2.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                      profile === option.id
                        ? 'border-[#596447] bg-[#394331] text-[#F2F0E8]'
                        : 'border-[#D8D2BE]/20 bg-[#181A17] text-[#D8D2BE]/70 hover:border-[#596447]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-[10px] tracking-[0.22em] text-[#D8D2BE]/75 uppercase"
              >
                {t.contactModal.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contactModal.messagePlaceholder}
                className="w-full resize-none border border-[#596447]/40 bg-[#181A17] px-4 py-3 text-sm text-[#F2F0E8] placeholder:text-[#D8D2BE]/35 focus:border-[#596447] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <EditorialButton type="submit" variant="primary" showArrow className="w-full">
              {t.contactModal.submitButton}
            </EditorialButton>
          </div>
        </form>
      )}
    </motion.div>
  );
}

export function BrandExperienceModal({
  isOpen,
  prefilledSubject = '',
  onClose,
}: BrandExperienceModalProps) {
  const { locale } = useLanguage();
  const { prefersReducedMotion } = useMotionSafe();

  useModalBehavior(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A17]/88 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="world-modal-title"
        >
          <BrandExperienceModalBody
            key={`${prefilledSubject || 'default'}-${locale}`}
            prefilledSubject={prefilledSubject}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

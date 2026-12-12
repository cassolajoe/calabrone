import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';
import { BRAND } from '../data/brand';
import { EditorialButton } from '../components/EditorialButton';
import { Reveal } from '../components/Reveal';
import { EDITORIAL_EASE, useMotionSafe } from '../hooks/useMotionSafe';

interface FinalCtaSectionProps {
  onOpenWorldModal: () => void;
}

export function FinalCtaSection({ onOpenWorldModal }: FinalCtaSectionProps) {
  const { t } = useLanguage();
  const { prefersReducedMotion } = useMotionSafe();

  return (
    <section
      id="mondo"
      aria-label={t.finalCta.sectionAria}
      className="editorial-grain relative overflow-hidden border-y border-[#596447]/60 bg-[#394331] py-28 text-[#F2F0E8] sm:py-36 lg:py-44"
    >
      {/* Enlarged Official Geometric Bee Emblem as Architectural Decorative Watermark */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0.08, scale: 0.96 }}
        whileInView={{ opacity: 0.16, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: prefersReducedMotion ? 0 : 1.2, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute top-1/2 left-1/2 z-0 w-[34rem] -translate-x-1/2 -translate-y-1/2 select-none sm:w-[44rem] lg:w-[54rem]"
      >
        <img
          src={BRAND.logo.src}
          alt=""
          width={BRAND.logo.width}
          height={BRAND.logo.height}
          decoding="async"
          className="h-auto w-full object-contain"
        />
      </motion.div>

      {/* Subtle antique-gold architectural inner hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 border border-[#A58A58]/25 sm:inset-8 lg:inset-12"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">
        <Reveal>
          <div className="mx-auto mb-8 flex justify-center">
            <img
              src={BRAND.logo.src}
              alt={BRAND.logo.alt}
              width={BRAND.logo.width}
              height={BRAND.logo.height}
              decoding="async"
              className="h-20 w-auto object-contain drop-shadow-[0_12px_28px_rgba(24,26,23,0.45)] sm:h-24"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#A58A58]/65" aria-hidden="true" />
            <p className="text-[11px] font-medium tracking-[0.32em] text-[#D8D2BE] uppercase">
              {t.finalCta.eyebrow}
            </p>
            <span className="h-px w-10 bg-[#A58A58]/65" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <h2 className="font-editorial text-4xl leading-[1.04] font-medium tracking-[0.04em] text-[#F2F0E8] uppercase sm:text-5xl lg:text-6xl">
            {t.finalCta.title}
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="font-editorial mt-6 text-2xl text-[#D8D2BE] italic sm:text-3xl">
            {t.finalCta.text}
          </p>
          <p className="mt-2 text-xs tracking-[0.14em] text-[#D8D2BE]/80 uppercase">
            {t.finalCta.subtext}
          </p>
        </Reveal>

        <Reveal delay={0.28} className="mt-10">
          <EditorialButton variant="charcoal" showArrow onClick={onOpenWorldModal}>
            {t.finalCta.buttonLabel}
          </EditorialButton>
        </Reveal>
      </div>
    </section>
  );
}

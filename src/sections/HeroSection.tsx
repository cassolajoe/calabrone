import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { HERO_CONTENT } from '../data/brand';
import { EditorialButton } from '../components/EditorialButton';
import { EDITORIAL_EASE, useMotionSafe } from '../hooks/useMotionSafe';

export function HeroSection() {
  const { t } = useLanguage();
  const { prefersReducedMotion } = useMotionSafe();

  return (
    <section
      id="hero"
      aria-label={t.hero.sectionAria}
      className="editorial-grain relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#20231F] pt-28 pb-10 text-[#F2F0E8]"
    >
      {/* Background Cinematographic Hero Photography */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={HERO_CONTENT.image.src}
          alt={t.hero.imageAlt}
          width={HERO_CONTENT.image.width}
          height={HERO_CONTENT.image.height}
          fetchPriority="high"
          decoding="async"
          initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.72 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.5, ease: EDITORIAL_EASE }}
          className="h-full w-full object-cover object-[72%_center] sm:object-center"
        />

        {/* Restrained charcoal chiaroscuro directional veil */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#20231F]/96 via-[#20231F]/76 to-[#20231F]/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#20231F] via-transparent to-[#20231F]/70"
        />
      </div>

      {/* Main Asymmetric Editorial Grid */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 py-8 lg:px-10 lg:py-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* Institutional Olive Eyebrow with subtle Antique Gold hairline */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: EDITORIAL_EASE }}
              className="mb-7 inline-flex items-center gap-3.5 border border-[#596447]/55 bg-[#394331]/55 px-4 py-2"
            >
              <span className="h-px w-6 bg-[#A58A58]/75" aria-hidden="true" />
              <span className="text-[10px] font-medium tracking-[0.26em] text-[#D8D2BE] uppercase">
                {t.hero.concept}
              </span>
            </motion.div>

            {/* Monumental Editorial Display Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.9,
                delay: prefersReducedMotion ? 0 : 0.12,
                ease: EDITORIAL_EASE,
              }}
              className="font-editorial text-5xl leading-[0.98] font-medium tracking-[0.03em] text-[#F2F0E8] uppercase sm:text-6xl md:text-[4.25rem] lg:text-[4.4rem] xl:text-[4.85rem]"
            >
              {t.hero.headlineLines.map((line, index) => (
                <span key={line} className={`block ${index === 1 ? 'text-[#D8D2BE]' : ''}`}>
                  {line}
                </span>
              ))}
            </motion.h1>

            {/* Primary Subtitle + Bilingual Companion Line */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.85,
                delay: prefersReducedMotion ? 0 : 0.26,
                ease: EDITORIAL_EASE,
              }}
              className="mt-8 max-w-xl border-l-2 border-[#596447] pl-5"
            >
              <p className="font-editorial text-xl leading-snug text-[#F2F0E8]/95 italic sm:text-2xl">
                {t.hero.subtitle}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed font-light tracking-[0.04em] text-[#D8D2BE]/75 sm:text-sm">
                {t.hero.companionLine}
              </p>
            </motion.div>

            {/* Primary (Olive Green) & Secondary (Charcoal/Olive) CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.85,
                delay: prefersReducedMotion ? 0 : 0.38,
                ease: EDITORIAL_EASE,
              }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <EditorialButton href={HERO_CONTENT.primaryCta.href} variant="primary" showArrow>
                {t.hero.primaryCta}
              </EditorialButton>
              <EditorialButton href={HERO_CONTENT.secondaryCta.href} variant="secondary">
                {t.hero.secondaryCta}
              </EditorialButton>
            </motion.div>
          </div>

          {/* Right-side architectural olive/charcoal seal on desktop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1,
              delay: prefersReducedMotion ? 0 : 0.5,
            }}
            className="hidden lg:col-span-5 lg:flex lg:justify-end"
          >
            <div className="border border-[#596447]/55 bg-[#20231F]/80 px-5 py-4 backdrop-blur-xs">
              <p className="text-[10px] font-medium tracking-[0.28em] text-[#596447] uppercase">
                {t.hero.sealEyebrow}
              </p>
              <p className="font-editorial mt-1 text-lg italic text-[#D8D2BE]">
                {t.hero.sealText}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Editorial Details Strip */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.8,
          delay: prefersReducedMotion ? 0 : 0.48,
          ease: EDITORIAL_EASE,
        }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-5 border-t border-[#596447]/35 pt-6 md:flex-row md:items-center">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-medium tracking-[0.26em] text-[#D8D2BE]/85 uppercase sm:text-[11px]">
            {t.hero.editorialBadges.map((badge, index) => (
              <li key={badge} className="flex items-center gap-6">
                <span>{badge}.</span>
                {index < t.hero.editorialBadges.length - 1 && (
                  <span
                    className="hidden h-1 w-1 rotate-45 bg-[#A58A58] sm:inline-block"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ul>

          <a
            href="#storia"
            className="group inline-flex items-center gap-2.5 self-start text-[10px] font-medium tracking-[0.26em] text-[#D8D2BE] uppercase transition-colors hover:text-[#F2F0E8] md:self-auto"
          >
            <span>{t.hero.scrollCue}</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-[#596447] transition-transform duration-300 group-hover:translate-y-1 group-hover:text-[#A58A58]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

import { useLanguage } from '../hooks/useLanguage';
import { ESPRESSO_CULTURE } from '../data/brand';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function EspressoCultureSection() {
  const { t } = useLanguage();

  return (
    <section
      id="cultura"
      aria-label={t.culture.sectionAria}
      className="editorial-grain relative overflow-hidden border-t border-[#596447]/30 bg-[#20231F] py-24 text-[#F2F0E8] sm:py-32 lg:py-40"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={t.culture.eyebrow} title={t.culture.title} />
          </div>
          <Reveal delay={0.14} className="lg:col-span-5">
            <p className="border-l-2 border-[#596447] pl-5 text-sm leading-relaxed font-light text-[#D8D2BE]/85 sm:text-base">
              {t.culture.lead}
            </p>
          </Reveal>
        </div>

        {/* Full-Width Emotional Espresso Photography Frame */}
        <Reveal delay={0.16} className="mt-14">
          <div className="relative overflow-hidden border border-[#596447]/55 bg-[#181A17]">
            <img
              src={ESPRESSO_CULTURE.image.src}
              alt={t.culture.imageAlt}
              width={ESPRESSO_CULTURE.image.width}
              height={ESPRESSO_CULTURE.image.height}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/10]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20231F]/90 via-[#20231F]/20 to-transparent"
            />
            <div className="absolute right-6 bottom-6 left-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end lg:right-10 lg:bottom-9 lg:left-10">
              <p className="font-editorial text-2xl font-medium tracking-[0.04em] text-[#F2F0E8] uppercase sm:text-3xl lg:text-4xl">
                “{t.culture.motto}”
              </p>
              <span className="border border-[#596447]/70 bg-[#394331]/80 px-3 py-1 text-[10px] tracking-[0.28em] text-[#D8D2BE] uppercase">
                {t.culture.badge}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Three Editorial Culture Phrases */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#596447]/35 pt-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#596447]/35">
          {t.culture.phrases.map((phrase, index) => (
            <Reveal
              key={phrase.lead}
              delay={0.08 * index}
              className="md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <span className="text-[10px] font-semibold tracking-[0.26em] text-[#596447] uppercase">
                0{index + 1} · {t.culture.phraseTag}
              </span>
              <p className="font-editorial mt-3 text-2xl leading-snug text-[#F2F0E8] italic">
                {phrase.lead}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed font-light text-[#D8D2BE]/75">
                {phrase.sub}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

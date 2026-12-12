import { useLanguage } from '../hooks/useLanguage';
import { BRAND, STORY_CONTENT } from '../data/brand';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function StorySection() {
  const { t } = useLanguage();

  return (
    <section
      id="storia"
      aria-labelledby="storia-title"
      className="editorial-grain relative overflow-hidden border-t border-[#596447]/30 bg-[#394331] py-24 text-[#F2F0E8] sm:py-32 lg:py-40"
    >
      {/* Subtle architectural top antique-gold hairline detail */}
      <div className="gold-rule absolute top-0 right-0 left-0 opacity-45" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Narrative Column */}
          <div className="lg:col-span-6">
            <SectionHeading
              headingId="storia-title"
              eyebrow={t.story.eyebrow}
              title={t.story.title}
              tone="olive"
            />

            {/* Vintage Italian packaging inspired charcoal/olive manifesto block */}
            <Reveal delay={0.12} className="mt-10">
              <blockquote className="relative border-y border-[#A58A58]/35 bg-[#20231F]/45 px-6 py-8">
                <span
                  aria-hidden="true"
                  className="absolute top-6 bottom-6 left-0 w-0.5 bg-[#596447]"
                />
                <p className="font-editorial text-2xl leading-[1.35] font-medium text-[#F2F0E8] italic sm:text-[1.7rem]">
                  “{t.story.manifestoPrimary}”
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 text-sm leading-relaxed font-light text-[#D8D2BE]/90 sm:text-base">
                {t.story.manifestoSecondary}
              </p>
            </Reveal>

            {/* Three Sensory Pillars */}
            <Reveal delay={0.28}>
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#D8D2BE]/18 pt-8 sm:grid-cols-3">
                {t.story.pillars.map((pillar, index) => (
                  <div key={pillar.label}>
                    <span className="text-[10px] font-medium tracking-[0.26em] text-[#A58A58] uppercase">
                      0{index + 1}
                    </span>
                    <h3 className="font-editorial mt-1 text-2xl font-medium text-[#F2F0E8]">
                      {pillar.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed font-light text-[#D8D2BE]/80">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Traditional Roastery Photograph Column */}
          <div className="lg:col-span-6 lg:pl-6">
            <Reveal delay={0.15} className="relative">
              <div className="heritage-frame border border-[#596447]/65 bg-[#20231F] p-3 sm:p-4">
                <div className="relative overflow-hidden bg-[#181A17]">
                  <img
                    src={STORY_CONTENT.image.src}
                    alt={t.story.imageAlt}
                    width={STORY_CONTENT.image.width}
                    height={STORY_CONTENT.image.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>

                {/* Classic Italian label footer bar */}
                <div className="mt-3 flex items-center justify-between border-t border-[#596447]/40 px-1 pt-3">
                  <span className="text-[10px] font-medium tracking-[0.28em] text-[#596447] uppercase">
                    {t.story.frameTag}
                  </span>
                  <span className="font-editorial text-sm italic text-[#D8D2BE]/80">
                    {t.story.frameQuote}
                  </span>
                </div>
              </div>

              {/* Official Calabrone Emblem Heritage Seal */}
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -left-3 hidden border border-[#596447]/70 bg-[#20231F] px-5 py-4 shadow-xl sm:flex sm:items-center sm:gap-3.5"
              >
                <img
                  src={BRAND.logo.src}
                  alt=""
                  width={BRAND.logo.width}
                  height={BRAND.logo.height}
                  decoding="async"
                  className="h-10 w-auto object-contain"
                />
                <div className="border-l border-[#A58A58]/40 pl-3.5">
                  <p className="text-[9px] tracking-[0.26em] text-[#596447] uppercase">
                    {t.story.sealLabel}
                  </p>
                  <p className="font-editorial text-base tracking-[0.12em] text-[#F2F0E8] uppercase">
                    Calabrone
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

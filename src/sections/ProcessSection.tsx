import { useLanguage } from '../hooks/useLanguage';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section
      id="processo"
      aria-labelledby="processo-title"
      className="editorial-grain relative border-t border-[#596447]/30 bg-[#20231F] py-24 text-[#F2F0E8] sm:py-32 lg:py-40"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-[#596447]/35 pb-12 lg:flex-row lg:items-end">
          <SectionHeading
            headingId="processo-title"
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            subtitle={t.process.intro}
          />
          <Reveal delay={0.15} className="hidden lg:block">
            <div className="text-right">
              <p className="text-[10px] font-medium tracking-[0.28em] text-[#596447] uppercase">
                {t.process.sideLabel}
              </p>
              <p className="font-editorial mt-1 text-lg italic text-[#D8D2BE]/80">
                {t.process.sideQuote}
              </p>
            </div>
          </Reveal>
        </div>

        {/* 4 Editorial Process Stages */}
        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
          {t.process.steps.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 0.08}
              className={`group flex flex-col ${index % 2 === 1 ? 'md:mt-12' : ''}`}
            >
              {/* Stage Image with Subtle Editorial Zoom */}
              <div className="relative overflow-hidden border border-[#596447]/40 bg-[#181A17] transition-colors duration-500 group-hover:border-[#596447]">
                <img
                  src={step.image.src}
                  alt={step.image.alt}
                  width={step.image.width}
                  height={step.image.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Discreet corner editorial tag */}
                <div className="absolute right-4 bottom-4 border border-[#596447]/65 bg-[#20231F]/90 px-3 py-1 backdrop-blur-xs">
                  <span className="font-editorial text-xs italic text-[#D8D2BE]">
                    {step.editorialNote}
                  </span>
                </div>
              </div>

              {/* Stage Typography Block with Monumental Olive Serif Numeral */}
              <div className="mt-7 flex items-start gap-6 border-t border-[#596447]/45 pt-6">
                <span
                  aria-hidden="true"
                  className="font-editorial text-5xl leading-none font-medium text-[#596447] sm:text-6xl"
                >
                  {step.number}
                </span>

                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-editorial text-2xl font-medium tracking-[0.1em] text-[#F2F0E8] uppercase sm:text-3xl">
                      {step.title}
                    </h3>
                    <span className="h-px w-5 bg-[#A58A58]/50" aria-hidden="true" />
                  </div>
                  <p className="mt-1 text-xs font-medium tracking-[0.18em] text-[#D8D2BE]/70 uppercase">
                    {step.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed font-light text-[#D8D2BE]/80">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

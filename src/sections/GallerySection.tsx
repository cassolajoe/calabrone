import { Maximize2 } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

interface GallerySectionProps {
  onSelectImageId: (itemId: string) => void;
}

export function GallerySection({ onSelectImageId }: GallerySectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="galleria"
      aria-label={t.gallery.sectionAria}
      className="editorial-grain relative border-t border-[#596447]/30 bg-[#1B1E1A] py-24 text-[#F2F0E8] sm:py-32 lg:py-40"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#596447]/35 pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.gallery.eyebrow}
            title={t.gallery.title}
            subtitle={t.gallery.subtitle}
          />
          <Reveal delay={0.14} className="hidden lg:block">
            <p className="text-[10px] font-semibold tracking-[0.28em] text-[#596447] uppercase">
              {t.gallery.archiveTag}
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Magazine Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
          {t.gallery.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06} className={item.spanClass}>
              <button
                type="button"
                onClick={() => onSelectImageId(item.id)}
                aria-label={`${t.a11y.expandPhotoPrefix} ${item.title}`}
                className={`group relative block w-full cursor-pointer overflow-hidden border border-[#596447]/40 bg-[#20231F] text-left transition-colors duration-500 hover:border-[#A58A58]/60 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A58A58] focus-visible:outline-offset-4 ${item.aspectClass}`}
              >
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Deep charcoal chiaroscuro scrim for crisp editorial caption contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#181A17]/96 via-[#20231F]/55 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Top right subtle zoom indicator */}
                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-[#596447]/70 bg-[#394331]/85 text-[#F2F0E8] opacity-0 transition-all duration-400 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </div>

                {/* Editorial caption inside frame */}
                <div className="absolute right-5 bottom-5 left-5">
                  <span className="inline-block border border-[#596447]/70 bg-[#394331]/85 px-2 py-0.5 text-[9px] font-medium tracking-[0.26em] text-[#D8D2BE] uppercase">
                    {item.tag}
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-medium text-[#F2F0E8]">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-md text-xs leading-relaxed font-light text-[#D8D2BE]/90">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

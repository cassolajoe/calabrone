import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

interface ProductsSectionProps {
  onSelectProductId: (productId: string) => void;
}

export function ProductsSection({ onSelectProductId }: ProductsSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="prodotti"
      aria-labelledby="prodotti-title"
      className="editorial-grain relative border-t border-[#596447]/30 bg-[#1B1E1A] py-24 text-[#F2F0E8] sm:py-32 lg:py-40"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            headingId="prodotti-title"
            eyebrow={t.products.eyebrow}
            title={t.products.title}
            subtitle={t.products.subtitle}
          />
          <Reveal delay={0.14}>
            <div className="inline-flex items-center gap-3 border border-[#596447] bg-[#394331]/55 px-4 py-2.5">
              <span className="h-1.5 w-1.5 bg-[#A58A58]" aria-hidden="true" />
              <span className="text-[10px] tracking-[0.22em] text-[#F2F0E8] uppercase">
                {t.products.collectionBadge}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Product Vitrine Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {t.products.items.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08} className="h-full">
              <article className="group flex h-full flex-col border border-[#596447]/35 bg-[#20231F] transition-colors duration-500 hover:border-[#596447]">
                {/* Packaging Photography */}
                <button
                  type="button"
                  onClick={() => onSelectProductId(product.id)}
                  aria-label={`${t.a11y.viewProductPrefix} ${product.name}`}
                  className="relative block w-full cursor-pointer overflow-hidden bg-[#181A17] text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A58A58]"
                >
                  <img
                    src={product.image.src}
                    alt={product.image.alt}
                    width={product.image.width}
                    height={product.image.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />
                  <div className="absolute top-3.5 left-3.5 border border-[#596447]/70 bg-[#394331]/90 px-2.5 py-1 backdrop-blur-xs">
                    <span className="text-[9px] font-medium tracking-[0.24em] text-[#F2F0E8] uppercase">
                      {product.editionTag}
                    </span>
                  </div>
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-editorial text-2xl font-medium tracking-[0.04em] text-[#F2F0E8] uppercase transition-colors duration-300 group-hover:text-[#D8D2BE]">
                      {product.name}
                    </h3>

                    <p className="mt-3 text-xs leading-relaxed font-light text-[#D8D2BE]/80">
                      {product.sensoryDescription}
                    </p>

                    {/* Intensity Gauge — Olive Green institutional bar */}
                    <div className="mt-5 border-t border-[#596447]/30 pt-4">
                      <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase">
                        <span className="text-[#D8D2BE]/65">{t.products.intensityTitle}</span>
                        <span className="text-[#D8D2BE]">{product.intensity}/10</span>
                      </div>
                      <div
                        className="mt-2 grid grid-cols-10 gap-1"
                        aria-label={t.a11y.intensityAria(product.intensity)}
                      >
                        {Array.from({ length: 10 }).map((_, dotIndex) => (
                          <span
                            key={dotIndex}
                            className={`h-1.5 ${
                              dotIndex < product.intensity ? 'bg-[#596447]' : 'bg-[#394331]/40'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Aromatic Notes */}
                    <div className="mt-4">
                      <p className="text-[10px] tracking-[0.22em] text-[#D8D2BE]/60 uppercase">
                        {t.products.aromaticNotesTitle}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {product.aromaticNotes.map((note) => (
                          <li
                            key={note}
                            className="border border-[#596447]/65 bg-[#394331]/55 px-2 py-0.5 text-[11px] font-light text-[#F2F0E8]"
                          >
                            {note}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Format & Weight */}
                    <p className="mt-4 border-t border-[#596447]/25 pt-3.5 text-[11px] tracking-[0.12em] text-[#D8D2BE]/75">
                      {product.formatSummary}
                    </p>
                  </div>

                  {/* Product Action Button — Institutional Olive Green */}
                  <button
                    type="button"
                    onClick={() => onSelectProductId(product.id)}
                    className="mt-6 flex w-full cursor-pointer items-center justify-between border border-[#596447] bg-[#394331]/45 px-4 py-3.5 text-[10px] font-medium tracking-[0.22em] text-[#F2F0E8] uppercase transition-all duration-300 hover:border-[#A58A58]/70 hover:bg-[#596447]"
                  >
                    <span>{t.products.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Discreet catalog readiness note */}
        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-xs font-light tracking-[0.04em] text-[#D8D2BE]/55">
            {t.products.demonstrativeNotice}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

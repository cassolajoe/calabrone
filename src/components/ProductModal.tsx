import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, Layers, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import type { LocalizedProduct } from '../data/translations';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { EDITORIAL_EASE, useMotionSafe } from '../hooks/useMotionSafe';
import { EditorialButton } from './EditorialButton';

interface ProductModalProps {
  product: LocalizedProduct | null;
  onClose: () => void;
  onRequestInfo: (productName: string, format: string, weight: string) => void;
}

interface ProductModalContentProps {
  product: LocalizedProduct;
  onClose: () => void;
  onRequestInfo: (productName: string, format: string, weight: string) => void;
}

function ProductModalContent({ product, onClose, onRequestInfo }: ProductModalContentProps) {
  const { t } = useLanguage();
  const { prefersReducedMotion } = useMotionSafe();
  const [selectedFormat, setSelectedFormat] = useState(product.formats[0] ?? '');
  const [selectedWeight, setSelectedWeight] = useState(product.weights[0] ?? '');

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EDITORIAL_EASE }}
      onClick={(e) => e.stopPropagation()}
      className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#596447]/65 bg-[#20231F] text-[#F2F0E8] shadow-2xl md:grid-cols-12"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t.a11y.closeProductModal}
        className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D8D2BE]/20 bg-[#20231F]/80 text-[#F2F0E8] transition-colors hover:border-[#A58A58] hover:text-[#A58A58]"
      >
        <X className="h-4 w-4" strokeWidth={1.6} />
      </button>

      {/* Left Column: Packaging Portrait */}
      <div className="relative bg-[#181A17] md:col-span-5">
        <img
          src={product.image.src}
          alt={product.image.alt}
          width={product.image.width}
          height={product.image.height}
          className="h-72 w-full object-cover md:h-full"
        />
        <div className="absolute bottom-4 left-4 border border-[#596447]/70 bg-[#394331]/90 px-3 py-1.5 backdrop-blur-xs">
          <span className="text-[10px] tracking-[0.24em] text-[#F2F0E8] uppercase">
            {product.editionTag}
          </span>
        </div>
      </div>

      {/* Right Column: Sensory Profile & E-Commerce-Ready Selectors */}
      <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-7">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[#596447] uppercase">
            {t.products.modalEyebrow}
          </p>

          <h3
            id="product-modal-title"
            className="font-editorial mt-2 text-3xl font-medium tracking-[0.04em] text-[#F2F0E8] uppercase sm:text-4xl"
          >
            {product.name}
          </h3>

          <p className="mt-4 text-sm leading-relaxed font-light text-[#D8D2BE]/90">
            {product.sensoryDescription}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed font-light text-[#D8D2BE]/70">
            {product.extendedStory}
          </p>

          {/* Intensity Meter */}
          <div className="mt-6 border-y border-[#596447]/30 py-4">
            <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase">
              <span className="text-[#D8D2BE]/70">{t.products.intensityTitle}</span>
              <span className="text-[#D8D2BE]">
                {product.intensity}/10 · {product.intensityLabel}
              </span>
            </div>
            <div
              className="mt-3 grid grid-cols-10 gap-1.5"
              aria-label={t.a11y.intensityAria(product.intensity)}
            >
              {Array.from({ length: 10 }).map((_, index) => (
                <span
                  key={index}
                  className={`h-1.5 transition-colors ${
                    index < product.intensity ? 'bg-[#596447]' : 'bg-[#394331]/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Aromatic Notes */}
          <div className="mt-5">
            <div className="flex items-center gap-2 text-[10px] tracking-[0.24em] text-[#D8D2BE]/70 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#A58A58]" strokeWidth={1.5} />
              <span>{t.products.aromaticNotesTitle}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.aromaticNotes.map((note) => (
                <span
                  key={note}
                  className="border border-[#596447]/65 bg-[#394331]/45 px-3 py-1 text-xs text-[#F2F0E8]"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Format & Weight selectors */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#D8D2BE]/70 uppercase">
                <Layers className="h-3.5 w-3.5 text-[#A58A58]" strokeWidth={1.5} />
                <span>{t.products.formatLabel}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.formats.map((format) => {
                  const active = selectedFormat === format;
                  return (
                    <button
                      key={format}
                      type="button"
                      onClick={() => setSelectedFormat(format)}
                      className={`cursor-pointer border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#596447] bg-[#394331] text-[#F2F0E8]'
                          : 'border-[#D8D2BE]/20 text-[#D8D2BE]/75 hover:border-[#596447]'
                      }`}
                    >
                      {format}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#D8D2BE]/70 uppercase">
                <Coffee className="h-3.5 w-3.5 text-[#A58A58]" strokeWidth={1.5} />
                <span>{t.products.weightLabel}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.weights.map((weight) => {
                  const active = selectedWeight === weight;
                  return (
                    <button
                      key={weight}
                      type="button"
                      onClick={() => setSelectedWeight(weight)}
                      className={`cursor-pointer border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#596447] bg-[#394331] text-[#F2F0E8]'
                          : 'border-[#D8D2BE]/20 text-[#D8D2BE]/75 hover:border-[#596447]'
                      }`}
                    >
                      {weight}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs text-[#D8D2BE]/75">
            <span className="text-[#A58A58]">{t.products.servingLabel}</span>{' '}
            {product.servingSuggestion}
          </p>
        </div>

        <div className="mt-7 border-t border-[#596447]/30 pt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <EditorialButton
              variant="primary"
              showArrow
              onClick={() => onRequestInfo(product.name, selectedFormat, selectedWeight)}
              className="w-full sm:w-auto"
            >
              {t.products.interestButton}
            </EditorialButton>
            <span className="text-[11px] italic text-[#D8D2BE]/55">{t.products.ecommerceNote}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProductModal({ product, onClose, onRequestInfo }: ProductModalProps) {
  const { locale } = useLanguage();
  const { prefersReducedMotion } = useMotionSafe();
  useModalBehavior(Boolean(product), onClose);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A17]/85 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <ProductModalContent
            key={`${product.id}-${locale}`}
            product={product}
            onClose={onClose}
            onRequestInfo={onRequestInfo}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

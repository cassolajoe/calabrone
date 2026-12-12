import { motion } from 'framer-motion';
import { BRAND } from '../data/brand';
import { EDITORIAL_EASE, useMotionSafe } from '../hooks/useMotionSafe';

interface BrandLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
  interactive?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-9 w-auto',
  md: 'h-11 w-auto',
  lg: 'h-16 w-auto',
} as const;

export function BrandLogo({
  showWordmark = true,
  size = 'md',
  tone = 'light',
  interactive = true,
  className = '',
}: BrandLogoProps) {
  const { prefersReducedMotion } = useMotionSafe();
  const titleColor = tone === 'light' ? 'text-[#F2F0E8]' : 'text-[#20231F]';
  const subColor = tone === 'light' ? 'text-[#596447]' : 'text-[#394331]';

  return (
    <motion.div
      className={`inline-flex items-center gap-3.5 select-none ${className}`}
      whileHover={interactive && !prefersReducedMotion ? { scale: 1.02 } : undefined}
      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
    >
      <img
        src={BRAND.logo.src}
        alt={BRAND.logo.alt}
        width={BRAND.logo.width}
        height={BRAND.logo.height}
        decoding="async"
        className={`${SIZE_MAP[size]} shrink-0 object-contain drop-shadow-[0_0_10px_rgba(216,210,190,0.18)] transition-transform duration-500`}
      />
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-sans text-[10px] font-semibold tracking-[0.34em] uppercase ${subColor}`}
          >
            Torrefazione
          </span>
          <span
            className={`font-editorial mt-1 text-xl font-semibold tracking-[0.16em] uppercase sm:text-2xl ${titleColor}`}
          >
            Calabrone
          </span>
        </div>
      )}
    </motion.div>
  );
}

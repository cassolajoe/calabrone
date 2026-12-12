import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { BRAND } from '../data/brand';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { EDITORIAL_EASE, useMotionSafe } from '../hooks/useMotionSafe';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { BrandLogo } from './BrandLogo';
import { LanguageToggle } from './LanguageToggle';

interface HeaderProps {
  onOpenWorldModal: () => void;
}

export function Header({ onOpenWorldModal }: HeaderProps) {
  const { t } = useLanguage();
  const isScrolled = useScrollPosition(44);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { prefersReducedMotion } = useMotionSafe();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useModalBehavior(mobileMenuOpen, () => setMobileMenuOpen(false));

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'border-b border-[#596447]/35 bg-[#20231F]/96 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#20231F]/90 via-[#20231F]/45 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
          <a
            href="#hero"
            aria-label={t.a11y.homeAria}
            className="focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A58A58] focus-visible:outline-offset-4"
          >
            <BrandLogo size="sm" />
          </a>

          <nav aria-label={t.a11y.mainNavAria} className="hidden items-center gap-8 lg:flex">
            {t.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-[11px] font-medium tracking-[0.2em] text-[#D8D2BE]/85 uppercase transition-colors duration-300 hover:text-[#F2F0E8]"
              >
                {item.label}
                <span className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-[#596447] transition-transform duration-400 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageToggle />
            <button
              type="button"
              onClick={onOpenWorldModal}
              className="cursor-pointer border border-[#596447] bg-[#394331]/55 px-5 py-2.5 text-[10px] font-medium tracking-[0.24em] text-[#F2F0E8] uppercase transition-all duration-300 hover:border-[#A58A58]/70 hover:bg-[#596447]"
            >
              {t.header.contactCta}
            </button>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.a11y.openMenu}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#596447]/65 bg-[#394331]/30 text-[#F2F0E8] transition-colors hover:border-[#A58A58]/70 hover:bg-[#394331]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Institutional Olive Green scroll progress rule */}
        {!prefersReducedMotion && (
          <motion.div
            style={{ scaleX }}
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#596447]"
          />
        )}
      </header>

      {/* Mobile Editorial Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#20231F] px-6 py-6 text-[#F2F0E8] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t.a11y.mobileNavAria}
          >
            <div className="flex items-center justify-between border-b border-[#596447]/35 pb-5">
              <BrandLogo size="sm" interactive={false} />
              <div className="flex items-center gap-2.5">
                <LanguageToggle />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t.a11y.closeMenu}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#596447]/60 text-[#F2F0E8] transition-colors hover:bg-[#394331]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <nav aria-label={t.a11y.mobileNavAria} className="my-auto flex flex-col gap-6 py-10">
              {t.navigation.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleMobileLinkClick}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : 0.05 * idx,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group flex items-baseline justify-between border-b border-[#394331] pb-4"
                >
                  <span className="font-editorial text-3xl tracking-[0.06em] text-[#F2F0E8] uppercase transition-colors group-hover:text-[#D8D2BE]">
                    {item.label}
                  </span>
                  <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#596447]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#596447]/35 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWorldModal();
                }}
                className="w-full cursor-pointer border border-[#596447] bg-[#596447] py-4 text-[11px] font-medium tracking-[0.24em] text-[#F2F0E8] uppercase transition-colors hover:bg-[#394331]"
              >
                {t.header.mobileCta}
              </button>
              <p className="mt-5 text-center font-editorial text-sm italic text-[#D8D2BE]/70">
                {BRAND.concept}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

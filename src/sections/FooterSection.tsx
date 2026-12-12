import { Camera, Globe, Mail } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { BrandLogo } from '../components/BrandLogo';
import { LanguageToggle } from '../components/LanguageToggle';

interface FooterSectionProps {
  onSelectProductId: (productId: string) => void;
  onOpenWorldModal: () => void;
  onOpenPrivacyModal: () => void;
}

export function FooterSection({
  onSelectProductId,
  onOpenWorldModal,
  onOpenPrivacyModal,
}: FooterSectionProps) {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-[#20231F] pt-20 pb-12 text-[#D8D2BE]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-[#596447]/35 pb-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Institutional Column */}
          <div className="lg:col-span-4">
            <a href="#hero" aria-label={t.a11y.backToTopAria}>
              <BrandLogo size="md" />
            </a>
            <p className="font-editorial mt-6 text-xl italic text-[#D8D2BE]/90">
              “{t.footer.concept}”
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed font-light text-[#D8D2BE]/70">
              {t.footer.description}
            </p>

            {/* Social Channels Prepared (No invented handles) + Language Toggle */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {[
                { label: t.footer.socialLabels.social, icon: Camera },
                { label: t.footer.socialLabels.email, icon: Mail },
                { label: t.footer.socialLabels.web, icon: Globe },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <button
                    key={social.label}
                    type="button"
                    onClick={onOpenWorldModal}
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#596447]/55 bg-[#394331]/30 text-[#D8D2BE] transition-colors duration-300 hover:border-[#A58A58]/70 hover:bg-[#596447] hover:text-[#F2F0E8]"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                );
              })}

              <LanguageToggle className="ml-1" />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[10px] font-semibold tracking-[0.28em] text-[#596447] uppercase">
              {t.footer.columns.navigation}
            </h3>
            <ul className="mt-5 space-y-3">
              {t.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-xs font-light tracking-[0.08em] text-[#D8D2BE]/80 transition-colors hover:text-[#F2F0E8]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-semibold tracking-[0.28em] text-[#596447] uppercase">
              {t.footer.columns.products}
            </h3>
            <ul className="mt-5 space-y-3">
              {t.products.items.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProductId(product.id)}
                    className="cursor-pointer text-left text-xs font-light tracking-[0.08em] text-[#D8D2BE]/80 transition-colors hover:text-[#F2F0E8]"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional & Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-semibold tracking-[0.28em] text-[#596447] uppercase">
              {t.footer.columns.institutional}
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="#storia"
                  className="text-xs font-light tracking-[0.08em] text-[#D8D2BE]/80 transition-colors hover:text-[#F2F0E8]"
                >
                  {t.footer.institutionalLinks.story}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWorldModal}
                  className="cursor-pointer text-left text-xs font-light tracking-[0.08em] text-[#D8D2BE]/80 transition-colors hover:text-[#F2F0E8]"
                >
                  {t.footer.institutionalLinks.contact}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacyModal}
                  className="cursor-pointer text-left text-xs font-light tracking-[0.08em] text-[#D8D2BE]/80 transition-colors hover:text-[#F2F0E8]"
                >
                  {t.footer.institutionalLinks.privacy}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Official Signature Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-editorial text-base tracking-[0.04em] text-[#F2F0E8]">
            {t.footer.signature}
          </p>
          <p className="text-[11px] font-light tracking-[0.1em] text-[#596447] uppercase">
            {t.footer.originLine}
          </p>
        </div>
      </div>
    </footer>
  );
}

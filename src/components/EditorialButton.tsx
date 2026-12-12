import { ArrowRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'charcoal' | 'ghost';

interface SharedProps {
  children: ReactNode;
  variant?: Variant;
  showArrow?: boolean;
  className?: string;
}

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-[#596447] text-[#F2F0E8] border border-[#596447] hover:bg-[#394331] hover:border-[#A58A58]/70',
  secondary:
    'bg-[#20231F]/65 text-[#F2F0E8] border border-[#596447]/80 hover:bg-[#394331] hover:border-[#D8D2BE]/55',
  charcoal:
    'bg-[#20231F] text-[#F2F0E8] border border-[#A58A58]/50 hover:bg-[#596447] hover:border-[#D8D2BE]/50',
  ghost:
    'bg-transparent text-[#D8D2BE] border border-[#D8D2BE]/28 hover:border-[#596447] hover:bg-[#394331]/60 hover:text-[#F2F0E8]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-3 px-7 py-4 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-400 ease-out cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A58A58] focus-visible:outline-offset-4';

export function EditorialButton(props: ButtonProps | LinkProps) {
  const { children, variant = 'primary', showArrow = false, className = '' } = props;
  const composed = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (props.href !== undefined) {
    const { variant: _v, showArrow: _a, className: _c, children: _ch, ...anchorProps } = props;
    return (
      <a className={composed} {...anchorProps}>
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    showArrow: _a,
    className: _c,
    children: _ch,
    type = 'button',
    ...buttonProps
  } = props;
  return (
    <button type={type} className={composed} {...buttonProps}>
      {content}
    </button>
  );
}

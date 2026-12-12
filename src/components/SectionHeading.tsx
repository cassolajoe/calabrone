import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  headingId?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'olive';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  headingId,
  subtitle,
  align = 'left',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const eyebrowColor = tone === 'olive' ? 'text-[#D8D2BE]' : 'text-[#596447]';

  return (
    <Reveal className={`${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      <div
        className={`mb-4 flex items-center gap-3 ${isCentered ? 'justify-center' : 'justify-start'}`}
      >
        <span className="h-px w-8 bg-[#A58A58]/60" aria-hidden="true" />
        <p className={`text-[11px] font-semibold tracking-[0.28em] uppercase ${eyebrowColor}`}>
          {eyebrow}
        </p>
        {isCentered && <span className="h-px w-8 bg-[#A58A58]/60" aria-hidden="true" />}
      </div>

      <h2
        id={headingId}
        className="font-editorial text-4xl leading-[1.05] font-medium tracking-[0.04em] text-[#F2F0E8] uppercase sm:text-5xl lg:text-[3.5rem]"
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mt-6 text-sm leading-relaxed font-light text-[#D8D2BE]/80 sm:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

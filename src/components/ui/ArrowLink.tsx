import { ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { RollingText } from '@/components/ui/RollingText';

const LIGHT_TEXT =
  'group inline-flex items-center gap-3 min-h-[44px] text-[18px] font-normal tracking-[-0.02em] text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-[6px]';

const DARK_TEXT =
  'group inline-flex items-center gap-3 min-h-[44px] text-[18px] font-normal tracking-[-0.02em] text-[#FAF7F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3] rounded-[6px]';

const BOX_LIGHT =
  'relative overflow-hidden inline-flex h-[30px] w-[30px] items-center justify-center rounded-[7px] border border-[#111111] text-[#111111] transition-[background-color,color] duration-200 group-hover:bg-[#111111] group-hover:text-[#FAF7F3]';

const BOX_DARK =
  'relative overflow-hidden inline-flex h-[30px] w-[30px] items-center justify-center rounded-[7px] border border-[#FAF7F3]/75 text-[#FAF7F3] transition-[background-color,color] duration-200 group-hover:bg-[#FAF7F3] group-hover:text-[#111111]';

function DiagonalArrows() {
  return (
    <>
      <ArrowUpRight
        size={15}
        strokeWidth={1.75}
        className="transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:opacity-0"
      />
      <ArrowUpRight
        size={15}
        strokeWidth={1.75}
        className="absolute -translate-x-5 translate-y-5 opacity-0 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
      />
    </>
  );
}

interface BaseProps {
  label: string;
  className?: string;
}

export function ArrowLinkLight({
  label,
  className = '',
  ...props
}: BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${LIGHT_TEXT} ${className}`} {...props}>
      <RollingText text={label} />
      <span aria-hidden="true" className={BOX_LIGHT}>
        <DiagonalArrows />
      </span>
    </a>
  );
}

export function ArrowLinkDark({
  label,
  className = '',
  ...props
}: BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${DARK_TEXT} ${className}`} {...props}>
      <RollingText text={label} />
      <span aria-hidden="true" className={BOX_DARK}>
        <DiagonalArrows />
      </span>
    </a>
  );
}

export function ArrowButtonLight({
  label,
  className = '',
  type = 'button',
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${LIGHT_TEXT} ${className}`} {...props}>
      <RollingText text={label} />
      <span aria-hidden="true" className={BOX_LIGHT}>
        <DiagonalArrows />
      </span>
    </button>
  );
}

export function ArrowButtonDark({
  label,
  className = '',
  type = 'button',
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${DARK_TEXT} ${className}`} {...props}>
      <RollingText text={label} />
      <span aria-hidden="true" className={BOX_DARK}>
        <DiagonalArrows />
      </span>
    </button>
  );
}

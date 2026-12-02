import Link from 'next/link';
import { cn } from '@/lib/utils';

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'outline' | 'solid' | 'invert' | 'invert-solid';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  external?: boolean;
  /** Direction of the animated arrow. Default: taken from a trailing →, ↗ or ↑ in the label. */
  arrow?: 'right' | 'up-right' | 'up' | false;
  'aria-label'?: string;
};

// `base` = resting colours, `wipe` = colour that floods in from below on hover, `text` = text colour once flooded.
const variants = {
  outline: { base: 'border-ink bg-transparent text-ink hover:border-blueberry hover:text-cream', wipe: 'bg-blueberry' },
  solid: { base: 'border-blueberry bg-blueberry text-cream hover:border-ink', wipe: 'bg-ink' },
  invert: { base: 'border-cream bg-transparent text-cream hover:text-blueberry', wipe: 'bg-cream' },
  'invert-solid': { base: 'border-cream bg-cream text-blueberry hover:text-cream', wipe: 'bg-blueberry' },
};

const rot = { right: 'rotate-0', 'up-right': '-rotate-45', up: '-rotate-90' };

/** Arrow that slides out and is replaced by a second copy sliding in from the opposite side. */
export function ArrowSwap({ dir = 'right', className }: { dir?: 'right' | 'up-right' | 'up'; className?: string }) {
  const svg = (
    <svg viewBox="0 0 24 24" aria-hidden className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
  return (
    <span aria-hidden className={cn('relative inline-block h-[1.1em] w-[1.1em] shrink-0 overflow-hidden', rot[dir], className)}>
      <span className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/btn:translate-x-[130%]">{svg}</span>
      <span className="absolute inset-0 -translate-x-[130%] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/btn:translate-x-0">{svg}</span>
    </span>
  );
}

/** Pill button: colour wipe from below, rolling label, swapping arrow, press-down feedback. */
export default function Button({
  href,
  onClick,
  children,
  variant = 'outline',
  className,
  type = 'button',
  disabled,
  external,
  arrow,
  ...rest
}: Props) {
  const v = variants[variant];
  let label: React.ReactNode = children;
  let dir: 'right' | 'up-right' | 'up' | undefined = arrow || undefined;
  if (typeof children === 'string') {
    const m = children.match(/\s*([→↗↑])\s*$/);
    if (m) {
      label = children.slice(0, m.index);
      if (arrow === undefined) dir = m[1] === '→' ? 'right' : m[1] === '↗' ? 'up-right' : 'up';
    }
  }
  const rollable = typeof label === 'string';

  const cls = cn(
    'pill group/btn relative overflow-hidden active:scale-95 hover:-translate-y-0.5',
    'transition-[transform,color,border-color] duration-300',
    v.base,
    disabled && 'pointer-events-none opacity-50',
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/btn:translate-y-0',
          v.wipe,
        )}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {rollable ? (
          <span className="relative inline-block overflow-hidden">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/btn:-translate-y-full">
              {label}
            </span>
            <span
              aria-hidden
              className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/btn:-translate-y-full"
            >
              {label}
            </span>
          </span>
        ) : (
          label
        )}
        {dir && <ArrowSwap dir={dir} />}
      </span>
    </>
  );

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls} {...rest}>
      {inner}
    </button>
  );
}

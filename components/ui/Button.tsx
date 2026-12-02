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
  'aria-label'?: string;
};

const variants = {
  outline: 'bg-transparent text-ink hover:border-blueberry hover:bg-blueberry hover:text-cream',
  solid: 'bg-blueberry text-cream hover:bg-transparent hover:text-blueberry',
  invert: 'border-cream bg-transparent text-cream hover:bg-cream hover:text-blueberry',
  'invert-solid': 'border-cream bg-cream text-blueberry hover:bg-transparent hover:text-cream',
};

export default function Button({
  href,
  onClick,
  children,
  variant = 'outline',
  className,
  type = 'button',
  disabled,
  external,
  ...rest
}: Props) {
  const cls = cn('pill', variants[variant], disabled && 'pointer-events-none opacity-50', className);
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    ) : (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls} {...rest}>
      {children}
    </button>
  );
}

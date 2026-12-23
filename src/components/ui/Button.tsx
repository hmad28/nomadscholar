import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-navy text-white border-transparent hover:bg-navy-light active:bg-navy-dark',
  secondary:
    'bg-sky text-white border-transparent hover:bg-sky-dark active:bg-sky-dark',
  ghost:
    'bg-surface text-navy border-line hover:border-navy/40 hover:bg-surface-muted active:bg-slate-200/70',
  danger:
    'bg-red-700 text-white border-transparent hover:bg-red-800 active:bg-red-900',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-11 min-w-11 px-3.5 py-2 text-sm',
  md: 'min-h-11 min-w-11 px-5 py-2.5 text-sm',
  lg: 'min-h-12 min-w-12 px-6 py-3 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      leftIcon,
      rightIcon,
      type = 'button',
      className = '',
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={[
          'inline-flex items-center justify-center gap-2 rounded-control border font-sans font-semibold',
          'transition-colors duration-150 motion-reduce:transition-none',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky',
          'disabled:cursor-not-allowed disabled:opacity-50',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {leftIcon ? (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        ) : null}
        <span>{children}</span>
        {rightIcon ? (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        ) : null}
      </button>
    );
  },
);

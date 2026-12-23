import React, { useRef, useState } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'cream';
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  magnetic?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  'aria-label'?: string;
}

export function Button({
  variant = 'primary',
  children,
  href,
  target,
  rel,
  className = '',
  magnetic = true,
  onClick,
  type = 'button',
  disabled,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-display font-bold rounded-full border-[2.5px] border-[#071C2C] transition-all duration-200 px-6 py-3 text-sm md:text-base whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2';

  const variants = {
    primary:
      'bg-[#FF5500] text-white shadow-[4px_4px_0_#071C2C] hover:bg-[#E04B00] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0_#071C2C] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#071C2C]',
    secondary:
      'bg-[#071C2C] text-[#FFF5E5] shadow-[4px_4px_0_#FFC107] hover:bg-[#0B2A42] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0_#FFC107] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#FFC107]',
    outline:
      'bg-[#FFF5E5] text-[#071C2C] shadow-[4px_4px_0_#071C2C] hover:bg-[#FFC107] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0_#071C2C] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#071C2C]',
    cream:
      'bg-[#FFF5E5] text-[#071C2C] shadow-[5px_5px_0_#071C2C] hover:bg-[#FFC107] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[7px_7px_0_#071C2C] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#071C2C]',
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!magnetic || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setPull({ x: dx * 0.14, y: dy * 0.18 });
  };

  const handleMouseLeave = () => {
    if (pull.x !== 0 || pull.y !== 0) {
      setPull({ x: 0, y: 0 });
    }
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;
  const innerStyle = magnetic
    ? {
        transform: `translate3d(${pull.x}px, ${pull.y}px, 0)`,
        transition: pull.x === 0 && pull.y === 0 ? 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
      }
    : undefined;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className.includes('w-full') ? 'block w-full' : 'inline-block'}
      style={innerStyle}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          className={classes}
          aria-label={ariaLabel}
          onClick={onClick}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          className={classes}
          onClick={onClick}
        >
          {children}
        </button>
      )}
    </div>
  );
}

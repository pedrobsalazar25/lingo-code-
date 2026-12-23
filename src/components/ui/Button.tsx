import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
  href?: string;
  className?: string;
}

export function Button({ variant = 'primary', children, href, className = '', ...props }: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-colors duration-300 px-6 py-3 text-sm md:text-base';
  
  const variants = {
    primary: 'bg-brand-orange/90 backdrop-blur-md text-white hover:bg-brand-orange shadow-[0_8px_16px_rgba(221,130,57,0.3)] hover:shadow-[0_12px_24px_rgba(221,130,57,0.4)] border border-white/20',
    secondary: 'bg-brand-darkblue/90 backdrop-blur-md text-white hover:bg-brand-darkblue shadow-[0_8px_16px_rgba(29,69,105,0.3)] hover:shadow-[0_12px_24px_rgba(29,69,105,0.4)] border border-white/20',
    outline: 'border border-brand-darkblue/30 bg-white/10 backdrop-blur-md text-brand-darkblue hover:bg-white/30 shadow-sm hover:shadow-md',
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

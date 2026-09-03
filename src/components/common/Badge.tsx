import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'sm',
  className = ''
}) => {
  const sizeClasses = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  const variantClasses = {
    primary: 'bg-migra-primary/10 text-migra-primary dark:bg-sky-950/60 dark:text-sky-300 font-semibold',
    secondary: 'bg-migra-secondary/10 text-migra-secondary dark:bg-rose-950/60 dark:text-rose-300 font-bold',
    accent: 'bg-amber-500/15 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-semibold',
    success: 'bg-emerald-500/15 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-semibold',
    warning: 'bg-orange-500/15 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300 font-semibold',
    info: 'bg-blue-500/15 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 font-semibold',
    outline: 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
  }[variant];

  return (
    <span className={`inline-flex items-center gap-1 rounded-full uppercase tracking-wider ${sizeClasses} ${variantClasses} ${className}`}>
      {children}
    </span>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}> = ({ children, className = '', onClick, hoverable = false }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-migra-darkCard border border-slate-200/80 dark:border-migra-darkBorder rounded-2xl p-4 shadow-xs transition-all ${
        hoverable ? 'hover:shadow-md hover:border-migra-primary/30 active:scale-[0.99] cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

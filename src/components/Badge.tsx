import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'brand' | 'success' | 'warning';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const variants = {
    default: 'bg-slate-800 text-slate-300 border border-slate-700',
    brand: 'bg-brand-900/60 text-brand-300 border border-brand-700/50',
    success: 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/50',
    warning: 'bg-amber-900/60 text-amber-300 border border-amber-700/50',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

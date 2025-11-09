import React from 'react';

const variantStyles = {
  default: 'bg-blue-500/20 border-blue-500/30 text-blue-400',
  outline: 'border-white/20 text-white',
  secondary: 'bg-slate-700 border-slate-600 text-slate-200',
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <div
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border ${variantStyles[variant]} ${className || ''}`}
      {...props}
    />
  );
}

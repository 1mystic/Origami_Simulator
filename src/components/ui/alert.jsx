import React from 'react';
import { AlertCircle } from 'lucide-react';

export function Alert({ className, children, ...props }) {
  return (
    <div
      className={`rounded-lg border border-white/10 bg-slate-900/50 p-4 ${className || ''}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function AlertDescription({ className, ...props }) {
  return (
    <div
      className={`text-sm text-slate-300 ${className || ''}`}
      {...props}
    />
  );
}

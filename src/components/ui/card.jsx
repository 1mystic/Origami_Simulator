import React from 'react';

export function Card({ className, ...props }) {
  return (
    <div
      className={`rounded-xl border border-white/10 bg-slate-900/50 shadow-lg ${className || ''}`}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return (
    <div
      className={`flex flex-col space-y-1.5 p-6 ${className || ''}`}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={`font-semibold leading-none tracking-tight ${className || ''}`}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }) {
  return (
    <div
      className={`p-6 pt-0 ${className || ''}`}
      {...props}
    />
  );
}

import React from 'react';

export function Slider({ value, onValueChange, min = 0, max = 100, step = 1, className }) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value?.[0] || 0}
      onChange={(e) => onValueChange?.([parseFloat(e.target.value)])}
      className={`w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 ${className || ''}`}
      style={{
        background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((value?.[0] || 0) - min) / (max - min) * 100}%, #334155 ${((value?.[0] || 0) - min) / (max - min) * 100}%, #334155 100%)`,
      }}
    />
  );
}

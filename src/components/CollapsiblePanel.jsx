import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export function CollapsiblePanel({
  title,
  icon: Icon,
  isOpen,
  onToggle,
  side = 'left',
  children,
  className = '',
}) {
  return (
    <div
      className={`fixed top-24 ${side === 'left' ? 'left-6' : 'right-6'} z-40 transition-all duration-300 ${className}`}
    >
      <div
        className={`bg-slate-900/80 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl overflow-hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-x-0' : side === 'left' ? '-translate-x-full opacity-0' : 'translate-x-full opacity-0'
        }`}
        style={{ maxHeight: isOpen ? '500px' : '0px' }}
      >
        <div className="w-80 max-h-96 overflow-y-auto">
          <div className="p-4">
            {children}
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className={`absolute top-0 ${
          side === 'left' ? 'right-full mr-3' : 'left-full ml-3'
        } w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 group`}
        title={isOpen ? 'Close' : 'Open'}
      >
        <Icon className={`w-6 h-6 transition-transform duration-300 ${isOpen && side === 'left' ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}

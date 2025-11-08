import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CollapsiblePanel({ 
  title, 
  icon: Icon, 
  children, 
  isOpen, 
  onToggle,
  side = 'right',
  className = ''
}) {
  return (
    <AnimatePresence mode="wait">
      {isOpen ? (
        <motion.div
          initial={{ x: side === 'right' ? 400 : -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: side === 'right' ? 400 : -400, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className={`fixed ${side === 'right' ? 'right-0' : 'left-0'} top-20 bottom-20 w-[400px] z-40 ${className}`}
        >
          <Card className="h-full glass-panel border-white/10 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900/50">
              <div className="flex items-center gap-2">
                {Icon && <Icon className="w-5 h-5 text-blue-400" />}
                <h3 className="text-lg font-semibold text-white">{title}</h3>
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={onToggle}
                className="text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {children}
            </div>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial={{ x: side === 'right' ? 100 : -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: side === 'right' ? 100 : -100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className={`fixed ${side === 'right' ? 'right-0' : 'left-0'} top-1/2 -translate-y-1/2 z-40`}
        >
          <Button
            onClick={onToggle}
            className={`h-32 ${
              side === 'right' 
                ? 'rounded-l-xl rounded-r-none' 
                : 'rounded-r-xl rounded-l-none'
            } bg-slate-900/90 backdrop-blur-lg border border-white/10 hover:bg-slate-800 px-2 shadow-xl`}
          >
            <div className="flex flex-col items-center gap-2">
              {side === 'right' ? (
                <ChevronLeft className="w-5 h-5 text-blue-400" />
              ) : (
                <ChevronRight className="w-5 h-5 text-blue-400" />
              )}
              {Icon && <Icon className="w-4 h-4 text-slate-400" />}
              <div 
                className="text-xs text-slate-400 font-medium"
                style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
              >
                {title}
              </div>
            </div>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
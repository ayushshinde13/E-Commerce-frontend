import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Heart, X, AlertCircle, Link as LinkIcon, Info } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

function ToastItem({ toast, onRemove }) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2500;
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const calculated = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(calculated);
      if (calculated === 0) {
        clearInterval(interval);
      }
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, []);

  const getStyle = () => {
    switch (toast.type) {
      case 'success':
        return {
          bg: 'bg-white dark:bg-stone-900 border-green-500',
          text: 'text-stone-900 dark:text-stone-50',
          icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
          progressBg: 'bg-green-500'
        };
      case 'pink':
        return {
          bg: 'bg-white dark:bg-stone-900 border-pink-500',
          text: 'text-stone-900 dark:text-stone-50',
          icon: <Heart className="w-5 h-5 fill-pink-500 text-pink-500" />,
          progressBg: 'bg-pink-500'
        };
      case 'neutral':
        return {
          bg: 'bg-white dark:bg-stone-900 border-stone-400',
          text: 'text-stone-900 dark:text-stone-50',
          icon: <X className="w-5 h-5 text-stone-500" />,
          progressBg: 'bg-stone-500'
        };
      case 'info':
        return {
          bg: 'bg-white dark:bg-stone-900 border-blue-500',
          text: 'text-stone-900 dark:text-stone-50',
          icon: <LinkIcon className="w-5 h-5 text-blue-500" />,
          progressBg: 'bg-blue-500'
        };
      case 'error':
        return {
          bg: 'bg-white dark:bg-stone-900 border-red-500',
          text: 'text-stone-900 dark:text-stone-50',
          icon: <AlertCircle className="w-5 h-5 text-red-500" />,
          progressBg: 'bg-red-500'
        };
      default:
        return {
          bg: 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800',
          text: 'text-stone-900 dark:text-stone-50',
          icon: <Info className="w-5 h-5 text-stone-500" />,
          progressBg: 'bg-amber-500'
        };
    }
  };

  const style = getStyle();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.9, x: 50 }}
      animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.8, x: 100, transition: { duration: 0.2 } }}
      className={`relative w-80 max-w-full rounded-xl border glassmorphism shadow-xl overflow-hidden flex items-center p-4 gap-3 ${style.bg}`}
    >
      <div className="flex-shrink-0">{style.icon}</div>
      <div className="flex-grow">
        <p className={`text-sm font-medium ${style.text}`}>{toast.message}</p>
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
      
      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-stone-100 dark:bg-stone-800">
        <div
          className={`h-full transition-all duration-75 ease-linear ${style.progressBg}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      <div className="flex flex-col gap-3 pointer-events-auto">
        <AnimatePresence>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

import { BookOpenText } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Spinner({ label = 'Loading' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="inline-flex items-center justify-center" role="status" aria-label={label}>
      <span className="relative inline-flex h-11 w-11 items-center justify-center">
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-violet-100 border-t-pink-400"
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={shouldReduceMotion ? undefined : { duration: 1.2, ease: 'linear', repeat: Infinity }}
        />
        <BookOpenText size={18} strokeWidth={1.8} className="text-violet-500" aria-hidden="true" />
      </span>
      <span className="sr-only">{label}</span>
    </div>
  );
}

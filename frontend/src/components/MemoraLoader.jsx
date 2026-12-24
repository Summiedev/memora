import { BookOpenText } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const MemoraLoaderOverlay = ({ message = 'Just a moment. Your memories await.' }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={message}
      style={{ background: 'linear-gradient(160deg,#fce4f3 0%,#ede9ff 50%,#dbeafe 100%)' }}
    >
      <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
        <span className="relative inline-flex h-20 w-20 items-center justify-center">
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[3px] border-white/70 border-t-pink-500 border-r-violet-500"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={shouldReduceMotion ? undefined : { duration: 1.45, ease: 'linear', repeat: Infinity }}
          />
          <BookOpenText size={30} strokeWidth={1.6} className="text-violet-600" aria-hidden="true" />
        </span>
        <div>
          <h2 className="chewy text-2xl text-purple-700 mb-1">Loading Memora</h2>
          <p className="text-sm text-purple-500 font-medium">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default MemoraLoaderOverlay;

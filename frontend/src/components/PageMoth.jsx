import { motion, useReducedMotion } from 'framer-motion';

/** Tiny hand-drawn keepsake moth used for quiet empty and success states. */
export default function PageMoth({ className = 'w-20 h-20' }) {
  const reduceMotion = useReducedMotion();
  return (
    <svg className={className} viewBox="0 0 96 80" fill="none" aria-hidden="true">
      <motion.g
        initial={reduceMotion ? false : { rotate: -5, y: 3, scale: 0.94 }}
        animate={{ rotate: 0, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 210, damping: 18 }}
        style={{ transformOrigin: '48px 42px' }}
      >
        <path d="M45 39C34 18 14 18 12 31c-2 11 14 18 31 16M51 39c11-21 31-21 33-8 2 11-14 18-31 16" fill="#EDE6FC" stroke="#9279BE" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M44 48C29 43 21 50 25 58c4 8 14 6 21-4M52 48c15-5 23 2 19 10-4 8-14 6-21-4" fill="#FCEBF2" stroke="#C77F9F" strokeWidth="2" strokeLinejoin="round" />
        <path d="M45 38c-2-7-7-9-12-10m18 10c2-7 7-9 12-10" stroke="#9279BE" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M45 37c0-4 6-4 6 0v18c0 5-6 5-6 0V37Z" fill="#D7C8F2" stroke="#8067AE" strokeWidth="2" />
        <circle cx="47" cy="44" r="1" fill="#5E4D83" />
        <circle cx="49" cy="44" r="1" fill="#5E4D83" />
        <path d="M47 48q1.5 1.5 3 0" stroke="#A85F80" strokeWidth="1.2" strokeLinecap="round" />
      </motion.g>
      <path d="M13 68c19-5 51-5 70 0" stroke="#DCCFED" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 5" />
    </svg>
  );
}

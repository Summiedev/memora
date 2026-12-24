import { motion, useReducedMotion } from 'framer-motion';

export default function KeepsakeIllustration({ kind = 'book' }) {
  const shouldReduceMotion = useReducedMotion();
  const draw = shouldReduceMotion
    ? { pathLength: 1, opacity: 1 }
    : { pathLength: 1, opacity: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } };

  return (
    <svg className="mx-auto mb-4 h-24 w-32" viewBox="0 0 128 96" aria-hidden="true">
      <path d="M16 19c19-8 34-5 48 5v55c-14-10-29-13-48-5z" fill="#f4efff" stroke="#9b89d0" strokeWidth="2" />
      <path d="M112 19c-19-8-34-5-48 5v55c14-10 29-13 48-5z" fill="#fff7fb" stroke="#9b89d0" strokeWidth="2" />
      <motion.path d="M20 33c14-5 26-3 36 3M20 43c13-4 25-2 36 4M108 33c-14-5-26-3-36 3M108 43c-13-4-25-2-36 4" fill="none" stroke="#c18ba8" strokeWidth="2" strokeLinecap="round" initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.5 }} animate={draw} />
      {kind === 'capsule' ? (
        <motion.g initial={shouldReduceMotion ? false : { y: 4, opacity: 0.5 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: shouldReduceMotion ? 0 : 0.3, delay: shouldReduceMotion ? 0 : 0.28 }}>
          <rect x="49" y="53" width="30" height="24" rx="7" fill="#ded8f5" stroke="#8471bd" strokeWidth="2" />
          <path d="M52 55l12 10 12-10" fill="none" stroke="#8471bd" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="64" cy="67" r="3" fill="#d86699" />
        </motion.g>
      ) : (
        <motion.path d="M64 13c-4-8-16-3-10 4 4 4 10 7 10 7s6-3 10-7c6-7-6-12-10-4z" fill="#d86699" initial={shouldReduceMotion ? false : { scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 360, damping: 25, delay: shouldReduceMotion ? 0 : 0.25 }} style={{ transformOrigin: '64px 17px' }} />
      )}
    </svg>
  );
}

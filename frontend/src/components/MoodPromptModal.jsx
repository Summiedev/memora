import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import MoodFace from './MoodFace';

const moods = [
  { label: 'Very low', value: 1, color: '#8c87a6' },
  { label: 'Low', value: 2, color: '#8b82b7' },
  { label: 'Okay', value: 3, color: '#7e8eb1' },
  { label: 'Good', value: 4, color: '#6d9e9a' },
  { label: 'Really good', value: 5, color: '#bf819c' },
];

export default function MoodPromptModal({ onSelect }) {
  const [savingMood, setSavingMood] = useState(null);
  const [error, setError] = useState('');
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    dialogRef.current?.querySelector('button')?.focus();
    return () => previousFocus instanceof HTMLElement && previousFocus.focus();
  }, []);

  const keepFocusInside = (event) => {
    if (event.key !== 'Tab') return;
    const buttons = [...(dialogRef.current?.querySelectorAll('button:not(:disabled)') || [])];
    if (!buttons.length) return;
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const selectMood = async (mood) => {
    if (savingMood !== null) return;
    setSavingMood(mood.value);
    setError('');
    try {
      await onSelect(mood.value);
    } catch {
      setError('Your mood could not be saved. Please try again.');
      setSavingMood(null);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-slate-950/25 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0.08 : 0.18 }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mood-prompt-title"
        aria-busy={savingMood !== null}
        ref={dialogRef}
        onKeyDown={keepFocusInside}
        className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-violet-100"
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={shouldReduceMotion ? { duration: 0.08 } : { type: 'spring', stiffness: 360, damping: 28 }}
      >
        <p className="text-xs font-bold tracking-wide text-violet-500 text-center mb-2">A moment for you</p>
        <h2 id="mood-prompt-title" className="text-xl font-semibold text-gray-800 mb-5 text-center quicksand">
          How are you feeling today?
        </h2>
        <div role="group" aria-label="Choose today's mood" className="grid grid-cols-5 gap-2">
          {moods.map((mood) => {
            const isSaving = savingMood === mood.value;
            return (
              <motion.button
                key={mood.value}
                type="button"
                aria-label={`${mood.label}, ${mood.value} out of 5`}
                aria-disabled={savingMood !== null}
                aria-busy={isSaving}
                className="min-h-16 rounded-2xl border border-violet-100 bg-violet-50/70 flex flex-col items-center justify-center gap-0.5 text-violet-800 aria-disabled:cursor-wait"
                animate={isSaving ? { y: shouldReduceMotion ? 0 : -2, scale: shouldReduceMotion ? 1 : 1.06, backgroundColor: '#f3e8ff', borderColor: '#c4b5fd' } : { y: 0, scale: 1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={shouldReduceMotion ? { duration: 0.08 } : { type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => selectMood(mood)}
              >
                <MoodFace mood={mood.value} size={30} />
                <span className="text-[10px] font-semibold">{mood.label}</span>
              </motion.button>
            );
          })}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {savingMood === null ? '' : 'Saving your mood'}
        </p>
        {error && <p className="mt-4 text-sm text-rose-600 text-center" role="alert">{error}</p>}
      </motion.div>
    </motion.div>
  );
}

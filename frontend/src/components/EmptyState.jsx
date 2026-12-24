import { useId } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import KeepsakeIllustration from './KeepsakeIllustration';
import PageMoth from './PageMoth';

/** A warm, feature-specific empty state with one clear next action. */
export default function EmptyState({
  title,
  description,
  kind = 'memory',
  action,
  compact = false,
}) {
  const titleId = useId();
  const isSearch = kind === 'search';
  const isCapsule = kind === 'capsule';

  return (
    <section
      className={`relative isolate mx-auto flex w-full flex-col items-center overflow-hidden rounded-[1.8rem] border border-violet-100/90 bg-gradient-to-br from-white via-[#fffafd] to-[#f7f5ff] text-center shadow-[0_12px_34px_rgba(87,67,129,0.07)] ${compact ? 'px-4 py-5' : 'max-w-2xl px-6 py-9 sm:px-10 sm:py-11'}`}
      aria-labelledby={titleId}
    >
      <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-pink-100/45 blur-2xl" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-14 -left-8 h-32 w-32 rounded-full bg-violet-100/55 blur-2xl" />

      <div className={`relative mb-3 flex items-center justify-center ${compact ? 'h-20 w-28' : 'h-28 w-40'}`}>
        {isSearch ? (
          <div className="relative grid h-16 w-20 place-items-center rounded-[1.25rem] border border-violet-100 bg-[#fffdf9] shadow-sm rotate-[-3deg]">
            <span aria-hidden="true" className="absolute left-3 right-3 top-5 border-t border-dashed border-pink-200" />
            <Search size={26} strokeWidth={1.8} className="relative z-10 text-violet-500" aria-hidden="true" />
            <span aria-hidden="true" className="absolute -bottom-2 -right-2 h-5 w-5 rounded-full border-2 border-white bg-pink-200" />
          </div>
        ) : (
          <>
            <div className="relative z-[1] scale-[0.82]">
              <KeepsakeIllustration kind={isCapsule ? 'capsule' : 'book'} />
            </div>
            {!compact && kind !== 'friends' && <PageMoth className="absolute -right-1 bottom-0 z-[2] h-14 w-16 rotate-6 drop-shadow-sm" />}
            {kind === 'friends' && (
              <svg aria-hidden="true" className="absolute right-0 top-1 h-10 w-12 rotate-6 drop-shadow-sm" viewBox="0 0 48 40" fill="none">
                <path d="M5 5.5h31a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6H18l-8 5v-5.3a6 6 0 0 1-5-5.7v-13a6 6 0 0 1 6-6Z" fill="#fff" stroke="#dfabc2" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M13 15h20M13 20h14" stroke="#b99bd7" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            )}
          </>
        )}
      </div>

      <h2 id={titleId} className={`relative z-[1] chewy text-violet-800 ${compact ? 'text-xl' : 'text-2xl sm:text-[1.7rem]'}`}>
        {title}
      </h2>
      {description && (
        <p className="relative z-[1] mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      )}
      {action && (
        action.to ? (
          <Link to={action.to} className="relative z-[1] mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-900/15 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600">
            {action.label}<ArrowRight size={15} aria-hidden="true" />
          </Link>
        ) : (
          <button type="button" onClick={action.onClick} className="relative z-[1] mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-900/15 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600">
            {action.label}<ArrowRight size={15} aria-hidden="true" />
          </button>
        )
      )}
    </section>
  );
}

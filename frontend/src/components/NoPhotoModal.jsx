import PageMoth from './PageMoth';

export default function NoPhotosModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-sm">
      <section role="dialog" aria-modal="true" aria-labelledby="no-photos-title" className="w-full max-w-sm rounded-[2rem] border border-violet-100 bg-[#fffdfb] p-7 text-center shadow-2xl shadow-violet-950/20">
        <div className="mx-auto mb-2 grid h-24 w-32 place-items-center rounded-[1.5rem] border border-pink-100 bg-gradient-to-br from-pink-50 to-violet-50">
          <PageMoth className="h-20 w-24" />
        </div>
        <h2 id="no-photos-title" className="chewy text-2xl text-violet-800">No photos in this little stack</h2>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">Add a photo memory when you’re ready, and it can join a future recap.</p>
        <button type="button" onClick={onClose} className="mt-5 min-h-11 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-900/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600">
          Back to my memories
        </button>
      </section>
    </div>
  );
}

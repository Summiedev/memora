const legacyKinds = new Map([
  ['\u{1F46F}', 'friends'],
  ['\u{1F491}', 'couple'],
  ['\u{1F393}', 'school'],
  ['\u{1F3E0}', 'family'],
  ['\u{1F4D6}', 'friends'],
  ['\u2728', 'custom'],
]);

export default function GroupCoverMark({ kind = 'custom', size = 34, className = '' }) {
  const normalized = String(kind || '').toLowerCase();
  const resolved = ['friends', 'couple', 'school', 'family', 'custom'].includes(normalized)
    ? normalized
    : legacyKinds.get(String(kind)) || 'custom';

  return (
    <svg aria-hidden="true" focusable="false" className={className} width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="2" y="2" width="36" height="36" rx="13" fill="#f6f1ff" />
      {resolved === 'friends' && <>
        <path d="M8.5 13.2c4.1-1.4 7.8-.9 11.5 1.5v14c-3.7-2.3-7.4-2.9-11.5-1.5z" fill="#fff" stroke="#8d7db8" strokeWidth="1.5" />
        <path d="M31.5 13.2c-4.1-1.4-7.8-.9-11.5 1.5v14c3.7-2.3 7.4-2.9 11.5-1.5z" fill="#fff" stroke="#8d7db8" strokeWidth="1.5" />
        <path d="M12 18h5m-5 3h5m6-3h5m-5 3h5" stroke="#d86699" strokeWidth="1.4" strokeLinecap="round" />
      </>}
      {resolved === 'couple' && <>
        <path d="M20 12c-4-5-10-1-8 3 1.2 2.2 5.2 5.7 8 7.7 2.8-2 6.8-5.5 8-7.7 2-4-4-8-8-3z" fill="#f3dbe9" stroke="#c8759d" strokeWidth="1.5" />
        <path d="M20 23v6m-4-3h8" stroke="#786aa8" strokeWidth="1.5" strokeLinecap="round" />
      </>}
      {resolved === 'school' && <>
        <path d="M10 10.5c4-1.4 7.4-.7 10 1.2v17c-2.6-1.9-6-2.6-10-1.2zM30 10.5c-4-1.4-7.4-.7-10 1.2v17c2.6-1.9 6-2.6 10-1.2z" fill="#fff" stroke="#8d7db8" strokeWidth="1.5" />
        <path d="M13 15h4m-4 3h4m6-3h4m-4 3h4" stroke="#6c9eaa" strokeWidth="1.4" strokeLinecap="round" />
      </>}
      {resolved === 'family' && <>
        <path d="m9 19 11-9 11 9v11H9z" fill="#fff" stroke="#8d7db8" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M17 30v-7h7v7" stroke="#d86699" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m7 18 13-10 13 10" stroke="#d86699" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </>}
      {resolved === 'custom' && <>
        <path d="M20 11c-2.4-4.4-7.3-2.3-5.2 1.2 1 1.6 3.2 3.2 5.2 4.5 2-1.3 4.2-2.9 5.2-4.5 2.1-3.5-2.8-5.6-5.2-1.2z" fill="#f5ddec" stroke="#c8759d" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M20 17v12m0-8c-5-3-7-1-7 1 0 2 3 3 7 2m0-1c5-3 7-1 7 1 0 2-3 3-7 2" stroke="#6f9c8c" strokeWidth="1.5" strokeLinecap="round" />
      </>}
    </svg>
  );
}

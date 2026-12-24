const moodValues = {
  'very low': 1,
  low: 2,
  okay: 3,
  good: 4,
  'really good': 5,
  sad: 1,
  anxious: 2,
  peaceful: 3,
  happy: 4,
  grateful: 5,
  excited: 5,
  angry: 1,
  frustrated: 1,
  joy: 4,
  love: 5,
  nostalgia: 3,
  hope: 4,
  sadness: 1,
};

export default function MoodFace({ mood = 3, size = 28, className = '' }) {
  const value = typeof mood === 'number' ? mood : (moodValues[String(mood).toLowerCase()] || 3);
  const mouth = value <= 1
    ? 'M9 21c1.6-2.4 4-3.6 7-3.6s5.4 1.2 7 3.6'
    : value === 2
      ? 'M9 20c1.7-1.5 4-2.2 7-2.2s5.3.7 7 2.2'
      : value === 3
        ? 'M10 19h12'
        : value === 4
          ? 'M9 18c1.6 2.2 4 3.3 7 3.3s5.4-1.1 7-3.3'
          : 'M8.5 17.5c1.8 3.2 4.3 4.8 7.5 4.8s5.7-1.6 7.5-4.8';
  const fill = ['#eeeaf7', '#efecfa', '#eaf0f8', '#e7f4f0', '#f9e8f0'][Math.min(Math.max(value, 1), 5) - 1];

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
    >
      <circle cx="16" cy="16" r="14" fill={fill} stroke="#8d7db8" strokeWidth="1.5" />
      <path d="M10.5 12.5v.1M21.5 12.5v.1" stroke="#584a78" strokeWidth="2.5" strokeLinecap="round" />
      {value === 1 && <path d="M23.2 15.3c2 1.2 2.5 3.4 1.7 5.2" stroke="#88aaca" strokeWidth="1.5" strokeLinecap="round" />}
      {value === 5 && <path d="M8.8 9.3l1.2-1.6 1.2 1.6M20.8 9.3 22 7.7l1.2 1.6" stroke="#d86699" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}
      <path d={mouth} stroke="#584a78" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

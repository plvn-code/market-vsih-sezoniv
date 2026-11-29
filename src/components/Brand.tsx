/** Logo: the mountain peaks from the shop's avatar, drawn as a clean line mark, + the wordmark. */
export function Peaks({ className = "" }: { className?: string }) {
  return (
    <svg className={`peaks ${className}`} viewBox="0 0 64 30" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path className="peaks-line" d="M2 28 20 6l9 11 7-8 26 19" />
      <path className="peaks-snow" d="m14.6 12.6 3.4 2.6 2-3 2.6 3.2 2.3-1.4M32.6 13l2.1 1.8 1.5-1.8 2 1.6" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`word ${className}`}>
      <span className="word-top">Market</span>
      <span className="word-main">Всіх сезонів</span>
    </span>
  );
}

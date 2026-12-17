export default function Logo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#1A4D2E" />
      <circle cx="24" cy="24" r="19.5" stroke="#E8A020" strokeWidth="1.5" fill="none" />
      {/* steam */}
      <path d="M20 13.5c0-1.4 1.6-1.8 1.6-3.5" stroke="#E8A020" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24.5 13.5c0-1.4 1.6-1.8 1.6-3.5" stroke="#E8A020" strokeWidth="1.6" strokeLinecap="round" />
      {/* pot */}
      <path
        d="M15.5 20h17c.8 0 1.4.7 1.3 1.5l-.3 2c-.2 1.4-1.4 2.5-2.9 2.5h-2.2a5.5 5.5 0 0 1-10.8 0h-2.2c-1.5 0-2.7-1.1-2.9-2.5l-.3-2c-.1-.8.5-1.5 1.3-1.5Z"
        fill="#E8A020"
      />
      <path d="M24 26.5V30" stroke="#1A4D2E" strokeWidth="1.6" strokeLinecap="round" />
      {/* leaf garnish */}
      <path
        d="M31 33.5c2.8.3 4.5-1 5-3-2.6-.6-4.5.7-5 3Z"
        fill="#7FB069"
      />
      <path d="M17 34h14" stroke="#FFF8E7" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

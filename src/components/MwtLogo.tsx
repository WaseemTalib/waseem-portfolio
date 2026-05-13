export function MwtLogo({ className = "" }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 135 55" 
      fill="none" 
      strokeWidth="10" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className={className}
    >
      <defs>
        <linearGradient id="mwt-logo-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#2dd4bf" />
        </linearGradient>
      </defs>
      <g stroke="url(#mwt-logo-grad)">
        <path d="M 15 45 L 15 10 L 30 30 L 45 10 L 45 45" />
        <path d="M 55 10 L 62.5 45 L 70 25 L 77.5 45 L 85 10" />
        <path d="M 95 10 L 115 10 M 105 10 L 105 45" />
        <circle cx="124" cy="43" r="5" fill="url(#mwt-logo-grad)" stroke="none" />
      </g>
    </svg>
  );
}

export default function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path
        d="M20 44V20l12 10 12-10v24l-12-10-12 10z"
        stroke="url(#g)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="g" x1="16" y1="18" x2="52" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a855f7" />
          <stop offset="0.5" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}


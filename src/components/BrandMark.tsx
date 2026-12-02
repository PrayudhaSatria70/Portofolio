type BrandMarkProps = {
  className?: string;
  title?: string;
};

export function BrandMark({ className = "h-10 w-10", title = "MS brand mark" }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="brandMarkFill" x1="16" y1="6" x2="48" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0d1829" />
          <stop offset="100%" stopColor="#05080f" />
        </linearGradient>
      </defs>
      <path
        d="M32 3.5 L55 17 V47 L32 60.5 L9 47 V17 Z"
        fill="url(#brandMarkFill)"
        stroke="#2de2c5"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 10 L48.5 19.5 V44.5 L32 54 L15.5 44.5 V19.5 Z"
        fill="none"
        stroke="#2de2c5"
        strokeOpacity="0.28"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="1.6" fill="#7dd3fc" />
      <circle cx="44" cy="20" r="1.6" fill="#7dd3fc" />
      <path
        d="M20 20 L32 16 L44 20"
        fill="none"
        stroke="#2de2c5"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        fill="#2de2c5"
        d="M16.5 42 V26.5 L21.2 36.8 L25.9 26.5 V42 H23.1 V33.2 L21.2 37.8 L19.3 33.2 V42 Z
           M30.2 42 V26.5 H36.6 C40.4 26.5 42.8 28.7 42.8 32 C42.8 34.1 41.7 35.7 39.8 36.5 L44.1 42 H40.7 L36.8 36.8 H33 V42 Z
           M33 34.2 H36.3 C38.2 34.2 39.5 33.2 39.5 31.7 C39.5 30.2 38.2 29.2 36.3 29.2 H33 Z"
      />
      <circle cx="32" cy="48.5" r="1.5" fill="#2de2c5" />
    </svg>
  );
}

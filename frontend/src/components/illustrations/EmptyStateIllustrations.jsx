export function NoLecturesIllustration({ className = "w-48 h-48" }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="100" cy="100" r="80" fill="#F3E8FF" opacity="0.6" />
      <rect x="55" y="45" width="90" height="110" rx="16" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="3" />
      <rect x="70" y="65" width="60" height="8" rx="4" fill="#DDD6FE" />
      <rect x="70" y="83" width="40" height="6" rx="3" fill="#E9D5FF" />
      <circle cx="100" cy="120" r="18" fill="#7C3AED" opacity="0.1" />
      <path d="M 95 112 L 108 120 L 95 128 Z" fill="#7C3AED" />
      <circle cx="150" cy="55" r="12" fill="#F472B6" opacity="0.8" />
      <path d="M 146 55 L 154 55 M 150 51 L 150 59" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function LectureCoverThumbnail({ index = 0, className = "w-full h-full" }) {
  const gradients = [
    ["#3B82F6", "#1E3A8A", "#60A5FA"],
    ["#7C3AED", "#4C1D95", "#C084FC"],
    ["#059669", "#064E3B", "#34D399"],
    ["#D97706", "#78350F", "#FBBF24"],
    ["#DB2777", "#831843", "#F472B6"],
  ];

  const [start, end, accent] = gradients[index % gradients.length];

  return (
    <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={start} />
          <stop offset="100%" stopColor={end} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#grad-${index})`} />
      {/* Abstract 3D Geometric shapes */}
      <circle cx="260" cy="40" r="70" fill={accent} opacity="0.25" />
      <rect x="-20" y="100" width="160" height="120" rx="30" fill="#FFFFFF" opacity="0.08" transform="rotate(-15)" />
      <polygon points="160,30 200,100 120,100" fill="#FFFFFF" opacity="0.1" />

      {/* Play button overlay */}
      <circle cx="160" cy="90" r="28" fill="rgba(15, 23, 42, 0.4)" backdropFilter="blur(8px)" />
      <path d="M 154 78 L 172 90 L 154 102 Z" fill="#FFFFFF" />
    </svg>
  );
}

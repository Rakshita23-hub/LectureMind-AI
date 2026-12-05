export default function AuthIllustration({ className = "w-full max-w-lg" }) {
  return (
    <svg
      viewBox="0 0 600 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Glow Filters */}
        <filter id="purpleGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="25" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="12" stdDeviation="15" floodColor="#4C1D95" floodOpacity="0.25" />
        </filter>
        <filter id="floatShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="20" stdDeviation="18" floodColor="#1E1B4B" floodOpacity="0.3" />
        </filter>

        {/* Gradients */}
        <linearGradient id="laptopScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4C1D95" />
          <stop offset="50%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>

        <linearGradient id="laptopBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DDD6FE" />
          <stop offset="100%" stopColor="#C4B5FD" />
        </linearGradient>

        <linearGradient id="book1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>

        <linearGradient id="book2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>

        <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#311042" />
        </linearGradient>

        <linearGradient id="playBtnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>

      {/* Ambient Backdrop Glows */}
      <circle cx="300" cy="240" r="160" fill="#7C3AED" opacity="0.25" filter="url(#purpleGlow)" />
      <circle cx="180" cy="160" r="80" fill="#C084FC" opacity="0.3" filter="url(#purpleGlow)" />

      {/* Stacked Books Base */}
      <g filter="url(#softShadow)">
        {/* Book 1 (Bottom purple book) */}
        <path
          d="M 170 380 L 320 420 L 420 380 L 270 340 Z"
          fill="url(#book1Grad)"
        />
        <path
          d="M 170 380 L 170 395 L 320 435 L 320 420 Z"
          fill="#4C1D95"
        />
        <path
          d="M 320 435 L 420 395 L 420 380 L 320 420 Z"
          fill="#F5F3FF"
        />

        {/* Book 2 (Middle lavender book) */}
        <path
          d="M 190 355 L 330 390 L 420 355 L 280 320 Z"
          fill="url(#book2Grad)"
        />
        <path
          d="M 190 355 L 190 370 L 330 405 L 330 390 Z"
          fill="#7C3AED"
        />
        <path
          d="M 330 405 L 420 370 L 420 355 L 330 390 Z"
          fill="#EDE9FE"
        />
      </g>

      {/* Main 3D Laptop */}
      <g filter="url(#floatShadow)">
        {/* Laptop Screen Frame */}
        <rect
          x="180"
          y="120"
          width="240"
          height="165"
          rx="16"
          fill="url(#laptopBodyGrad)"
        />

        {/* Laptop Display (Inner Screen) */}
        <rect
          x="190"
          y="130"
          width="220"
          height="145"
          rx="12"
          fill="url(#laptopScreenGrad)"
        />

        {/* UI Elements on Laptop Screen */}
        {/* Waveform / Video Timeline lines */}
        <rect x="210" y="150" width="80" height="8" rx="4" fill="#DDD6FE" opacity="0.7" />
        <rect x="210" y="165" width="50" height="6" rx="3" fill="#A78BFA" opacity="0.5" />

        {/* Play Button Icon */}
        <circle cx="300" cy="195" r="28" fill="url(#playBtnGrad)" />
        <polygon points="294,185 312,195 294,205" fill="#FFFFFF" />

        {/* Subtitles / Audio Wave Indicator */}
        <rect x="210" y="240" width="180" height="12" rx="6" fill="rgba(255,255,255,0.2)" />
        <rect x="210" y="240" width="70" height="12" rx="6" fill="#F472B6" />

        {/* Laptop Base Keyboard Deck */}
        <path
          d="M 140 285 L 460 285 L 490 315 L 110 315 Z"
          fill="url(#laptopBodyGrad)"
        />
        {/* Trackpad notch */}
        <path
          d="M 270 295 L 330 295 L 326 308 L 274 308 Z"
          fill="#C4B5FD"
        />
      </g>

      {/* Graduation Cap (Floating Left/Front) */}
      <g filter="url(#floatShadow)">
        {/* Cap Diamond Top */}
        <polygon points="120,330 180,310 240,330 180,350" fill="url(#capGrad)" />
        {/* Cap Skull Base */}
        <path d="M 150 340 L 150 365 C 150 375 210 375 210 365 L 210 340 Z" fill="#1E1B4B" />
        {/* Tassel String & Button */}
        <circle cx="180" cy="330" r="3" fill="#F59E0B" />
        <path d="M 180 330 Q 150 345 135 365" stroke="#F59E0B" strokeWidth="2.5" fill="none" />
        <circle cx="135" cy="365" r="4" fill="#F59E0B" />
      </g>

      {/* Floating UI Badges */}
      {/* Floating Badge 1: AI Badge */}
      <g filter="url(#softShadow)" className="animate-bounce">
        <rect x="110" y="140" width="54" height="44" rx="12" fill="#FFFFFF" />
        <rect x="112" y="142" width="50" height="40" rx="10" fill="#F3E8FF" />
        <text x="137" y="167" fill="#7C3AED" fontSize="18" fontWeight="800" textAnchor="middle">
          AI
        </text>
      </g>

      {/* Floating Badge 2: Video Transcribe Tag */}
      <g filter="url(#softShadow)">
        <rect x="420" y="150" width="70" height="36" rx="10" fill="#FFFFFF" />
        <path d="M 435 168 L 445 160 L 445 176 Z" fill="#7C3AED" />
        <line x1="452" y1="163" x2="475" y2="163" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        <line x1="452" y1="172" x2="468" y2="172" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Floating Sparkles */}
      <path d="M 440 250 L 445 235 L 450 250 L 465 255 L 450 260 L 445 275 L 440 260 L 425 255 Z" fill="#F472B6" />
      <path d="M 160 100 L 163 90 L 166 100 L 176 103 L 166 106 L 163 116 L 160 106 L 150 103 Z" fill="#F59E0B" />
      <circle cx="470" cy="320" r="6" fill="#A78BFA" opacity="0.8" />
      <circle cx="100" cy="270" r="4" fill="#C084FC" opacity="0.6" />
    </svg>
  );
}

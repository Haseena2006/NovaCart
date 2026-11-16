export default function Logo({ variant = 'dark', height = 36, showTagline = false, className = '' }) {
  const isLight = variant === 'light';
  const isMarkOnly = variant === 'mark';

  if (isMarkOnly) {
    return (
      <svg
        height={height}
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`novacart-mark ${className}`}
        aria-label="NovaCart Symbol"
      >
        <defs>
          <linearGradient id="markGradComp" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="markSparkleComp" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>
        </defs>
        <g transform="translate(3, 4)">
          <rect x="5" y="15" width="34" height="28" rx="8" fill={isLight ? '#FFFFFF' : '#14213D'} />
          <path d="M5 23C5 18.5817 8.58172 15 13 15H31C35.4183 15 39 18.5817 39 23V25C39 25 29 29 22 29C15 29 5 25 5 25V23Z" fill="url(#markGradComp)" opacity={isLight ? '0.95' : '0.9'} />
          <path d="M15 15V12C15 8.13401 18.134 5 22 5C25.866 5 29 8.13401 29 12V15" stroke={isLight ? '#FFFFFF' : '#14213D'} strokeWidth="3" strokeLinecap="round" />
          <path d="M18 15V12C18 9.79086 19.7909 8 22 8C24.2091 8 26 9.79086 26 12V15" stroke="url(#markGradComp)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M37 7C37 10.3137 39.6863 13 43 13C39.6863 13 37 15.6863 37 19C37 15.6863 34.3137 13 31 13C34.3137 13 37 10.3137 37 7Z" fill="url(#markSparkleComp)" />
        </g>
      </svg>
    );
  }

  const ratio = 240 / 52;
  const width = Math.round(height * ratio);

  return (
    <div className={`novacart-logo-wrapper d-inline-flex align-items-center ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 240 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="NovaCart Logo"
      >
        <defs>
          <linearGradient id={`novaGrad_${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLight ? '#60A5FA' : '#3B82F6'} />
            <stop offset="100%" stopColor={isLight ? '#3B82F6' : '#1D4ED8'} />
          </linearGradient>
          <linearGradient id={`sparkGrad_${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLight ? '#FFFFFF' : '#60A5FA'} />
            <stop offset="100%" stopColor={isLight ? '#93C5FD' : '#93C5FD'} />
          </linearGradient>
        </defs>

        {/* Shopping Bag Monogram with Nova Spark */}
        <g transform="translate(6, 4)">
          <rect x="4" y="14" width="34" height="28" rx="7" fill={isLight ? '#FFFFFF' : '#14213D'} />
          <path
            d="M4 22C4 17.5817 7.58172 14 12 14H30C34.4183 14 38 17.5817 38 22V24C38 24 28 28 21 28C14 28 4 24 4 24V22Z"
            fill={`url(#novaGrad_${variant})`}
            opacity={isLight ? '0.95' : '0.9'}
          />
          <path
            d="M14 14V11C14 7.13401 17.134 4 21 4C24.866 4 28 7.13401 28 11V14"
            stroke={isLight ? '#FFFFFF' : '#14213D'}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M17 14V11C17 8.79086 18.7909 7 21 7C23.2091 7 25 8.79086 25 11V14"
            stroke={`url(#novaGrad_${variant})`}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Nova Star */}
          <path
            d="M36 6C36 9.31371 38.6863 12 42 12C38.6863 12 36 14.6863 36 18C36 14.6863 33.3137 12 30 12C33.3137 12 36 9.31371 36 6Z"
            fill={`url(#sparkGrad_${variant})`}
          />
        </g>

        {/* Wordmark */}
        <text
          x="62"
          y="35"
          fontFamily="'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          fontSize="28"
          fontWeight="800"
          letterSpacing="-0.04em"
          fill={isLight ? '#FFFFFF' : '#14213D'}
        >
          Nova<tspan fill={isLight ? '#60A5FA' : '#3B82F6'}>Cart</tspan>
        </text>

        {/* Accent dot */}
        <circle cx="216" cy="30" r="3.5" fill={isLight ? '#60A5FA' : '#3B82F6'} />
      </svg>
      {showTagline && (
        <span className={`ms-2 small fw-semibold text-uppercase letter-spacing-1 ${isLight ? 'text-white-50' : 'text-muted'}`} style={{ fontSize: '0.65rem' }}>
          Premium Store
        </span>
      )}
    </div>
  );
}

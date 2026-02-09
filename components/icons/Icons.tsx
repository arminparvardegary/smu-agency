export const StrategyIcon = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M32 12L32 32L44 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="32" cy="32" r="3" fill="currentColor"/>
  </svg>
)

export const MarketingIcon = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="28" width="48" height="28" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M16 44H24M28 44H36M40 44H48" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M20 8L20 28M32 12L32 28M44 16L44 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

export const DesignIcon = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 52L32 12L52 52H12Z" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
    <line x1="32" y1="12" x2="32" y2="24" stroke="currentColor" strokeWidth="2"/>
  </svg>
)

export const AnalyticsIcon = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="40" width="8" height="16" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="28" y="28" width="8" height="28" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="44" y="16" width="8" height="40" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M16 36L32 24L48 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

export const CheckIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 13L9 17L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export const ArrowRightIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

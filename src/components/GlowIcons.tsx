import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
  color?: string;
  fill?: string;
}

export const GlowSparkleIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
    <path d="M20 3L20.8 5.2L23 6L20.8 6.8L20 9L19.2 6.8L17 6L19.2 5.2L20 3Z" />
  </svg>
);

export const GlowHeartIcon: React.FC<IconProps & { filled?: boolean }> = ({ className = "w-5 h-5", size, color = "currentColor", filled = false }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill={filled ? "#B5739E" : "none"} 
    stroke={filled ? "#B5739E" : color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export const GlowCartIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export const GlowLocationPinIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
    <path d="M12 2v2M22 10h-2M4 10H2" opacity="0.6" />
  </svg>
);

export const GlowCalendarIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <path d="M8 14h2v2H8zM14 14h2v2h-2zM8 18h2v2H8z" opacity="0.8" />
  </svg>
);

export const GlowStarIcon: React.FC<IconProps & { filled?: boolean }> = ({ className = "w-4 h-4", size, color = "#D4AF87", filled = true }) => (
  <svg 
    width={size || 16} 
    height={size || 16} 
    viewBox="0 0 24 24" 
    fill={filled ? color : "none"} 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const GlowWheelIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
    <circle cx="12" cy="12" r="2" fill={color} />
  </svg>
);

export const GlowCardIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <line x1="6" y1="15" x2="10" y2="15" />
  </svg>
);

export const GlowQRIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="3" height="3" />
    <rect x="18" y="14" width="3" height="3" />
    <rect x="14" y="18" width="7" height="3" />
  </svg>
);

export const GlowMenuIcon: React.FC<IconProps> = ({ className = "w-6 h-6", size, color = "currentColor" }) => (
  <svg 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="16" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </svg>
);

export const GlowCloseIcon: React.FC<IconProps> = ({ className = "w-6 h-6", size, color = "currentColor" }) => (
  <svg 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const GlowUserIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export const GlowScissorsIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size, color = "currentColor" }) => (
  <svg 
    width={size || 20} 
    height={size || 20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <line x1="20" y1="4" x2="8.12" y2="15.88" />
    <line x1="14.47" y1="14.47" x2="20" y2="20" />
    <line x1="8.12" y1="8.12" x2="12" y2="12" />
  </svg>
);

export const GlowOnTheWayLogo: React.FC<{ className?: string }> = ({ className = "h-8" }) => (
  <div className={`inline-flex items-center space-x-2 ${className}`}>
    <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-[#4A2545] to-[#B5739E] text-[#FFFBFA] shadow-md">
      <GlowLocationPinIcon size={18} color="#FFFBFA" />
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF87] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4AF87]"></span>
      </span>
    </div>
    <div className="flex flex-col">
      <span className="font-serif text-sm font-bold tracking-wide text-[#4A2545] leading-none">
        GlowHome
      </span>
      <span className="text-[10px] font-semibold text-[#B5739E] tracking-wider uppercase leading-tight">
        On The Way
      </span>
    </div>
  </div>
);

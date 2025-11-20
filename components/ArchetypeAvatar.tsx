import React from 'react';

interface AvatarProps {
  archetypeId: string;
  hairColor: string;
  outfitColor: string;
  className?: string;
}

export const ArchetypeAvatar: React.FC<AvatarProps> = ({ archetypeId, hairColor, outfitColor, className = "w-32 h-32" }) => {
  // This is a generative SVG component. In a real app, these paths would be complex artist assets.
  // Here we simulate the style differences with simple geometry and color.

  const getBaseShape = () => {
    switch (archetypeId) {
      case 'shonen': return <path d="M20 80 L50 90 L80 80 L80 100 L20 100 Z" fill={outfitColor} />; // Spiky outfit
      case 'tsundere': return <path d="M30 80 Q50 95 70 80 L70 100 L30 100 Z" fill={outfitColor} />; // Ribbon-like
      case 'villain': return <path d="M20 70 L50 100 L80 70 L80 100 L20 100 Z" fill={outfitColor} />; // High collar
      case 'hacker': return <path d="M25 85 L75 85 L75 100 L25 100 Z" fill={outfitColor} stroke={hairColor} strokeWidth="2" />; // Hoodie
      default: return <path d="M25 85 Q50 100 75 85 L75 100 L25 100 Z" fill={outfitColor} />;
    }
  };

  const getHair = () => {
    // SVG paths for hair styles
    const styles: Record<string, React.ReactNode> = {
      shonen: <path d="M20 40 L30 10 L40 35 L50 5 L60 35 L70 10 L80 40 Q50 30 20 40" fill={hairColor} />,
      tsundere: <g><path d="M10 50 L20 10 L80 10 L90 50" fill="none" stroke={hairColor} strokeWidth="8" /><path d="M25 40 Q50 10 75 40" fill={hairColor}/></g>,
      villain: <path d="M30 40 Q50 20 70 40 L70 60 L30 60 Z" fill={hairColor} />,
      hacker: <path d="M25 35 H75 V55 H25 Z" fill={hairColor} opacity="0.8" />, // Hood up
      isekai: <path d="M20 40 Q50 0 80 40" fill={hairColor} />,
      slice: <circle cx="50" cy="40" r="25" fill={hairColor} />
    };
    return styles[archetypeId] || styles['slice'];
  };

  return (
    <svg viewBox="0 0 100 100" className={`rounded-full border-4 border-white dark:border-cyber-neon bg-gray-200 dark:bg-gray-800 ${className}`}>
      {/* Background/Aura */}
      <circle cx="50" cy="50" r="45" fill="url(#grad)" opacity="0.2" />
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={hairColor} stopOpacity="0.2" />
          <stop offset="100%" stopColor={outfitColor} stopOpacity="0.2" />
        </linearGradient>
      </defs>
      
      {/* Body Base */}
      <circle cx="50" cy="70" r="20" fill="#ecc" /> 
      
      {/* Outfit */}
      {getBaseShape()}
      
      {/* Head */}
      <circle cx="50" cy="45" r="18" fill="#ecc" />
      
      {/* Eyes */}
      <circle cx="42" cy="45" r="2" fill="#333" />
      <circle cx="58" cy="45" r="2" fill="#333" />
      
      {/* Hair */}
      {getHair()}
      
    </svg>
  );
};
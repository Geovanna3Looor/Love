import { useId } from 'react';
import { motion } from 'framer-motion';

interface RomanticCandleProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function RomanticCandle({ size = 'lg', className = '' }: RomanticCandleProps) {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `${uid}-${name}`;

  const dims =
    size === 'sm'
      ? { width: 112, height: 128 }
      : size === 'md'
        ? { width: 150, height: 172 }
        : { width: 196, height: 224 };

  return (
    <div
      className={`relative mx-auto flex items-center justify-center select-none ${className}`}
      style={{ width: dims.width, height: dims.height }}
      aria-label="Velita encendida con corazón de luz"
      role="img"
    >
      {/* Warm ambient radial candlelight halo */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.12, 1.04, 1.15, 1],
          opacity: [0.58, 0.78, 0.65, 0.82, 0.58],
        }}
        transition={{
          duration: 3.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-4 h-44 w-44 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,214,70,0.65) 0%, rgba(255,120,30,0.38) 42%, rgba(200,29,58,0.18) 70%, transparent 100%)',
        }}
      />

      {/* Tiny warm glowing floating embers / sparks */}
      {[
        { left: '22%', top: '34%', delay: 0, dur: 3.8, size: 4 },
        { left: '78%', top: '30%', delay: 1.1, dur: 4.2, size: 3.5 },
        { left: '34%', top: '16%', delay: 0.6, dur: 3.5, size: 3 },
        { left: '68%', top: '18%', delay: 1.8, dur: 4.4, size: 4 },
      ].map((spark, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          animate={{
            y: [0, -18, -28],
            opacity: [0, 0.95, 0],
            scale: [0.7, 1.1, 0.4],
          }}
          transition={{
            duration: spark.dur,
            repeat: Infinity,
            delay: spark.delay,
            ease: 'easeOut',
          }}
          className="pointer-events-none absolute rounded-full"
          style={{
            left: spark.left,
            top: spark.top,
            width: spark.size,
            height: spark.size,
            background: 'radial-gradient(circle, #FFF3B0 0%, #F97316 70%, transparent 100%)',
            boxShadow: '0 0 8px rgba(255,180,50,0.85)',
          }}
        />
      ))}

      <svg
        viewBox="0 0 200 220"
        className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_12px_28px_rgba(255,110,30,0.28)]"
      >
        <defs>
          {/* Candle wax cylinder gradient */}
          <linearGradient id={id('waxBody')} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F0DCC4" />
            <stop offset="30%" stopColor="#FFF7EC" />
            <stop offset="72%" stopColor="#F5E4CF" />
            <stop offset="100%" stopColor="#D7BC9E" />
          </linearGradient>

          {/* Warm top wax pool */}
          <radialGradient id={id('waxPool')} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFE9B5" />
            <stop offset="65%" stopColor="#F8E2C8" />
            <stop offset="100%" stopColor="#E1C29E" />
          </radialGradient>

          {/* Outer candle flame: orange to warm red */}
          <radialGradient id={id('flameOuter')} cx="50%" cy="72%" r="60%">
            <stop offset="0%" stopColor="#FFF6B8" />
            <stop offset="38%" stopColor="#FACC15" />
            <stop offset="74%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#DC2626" stopOpacity="0.92" />
          </radialGradient>

          {/* Inner bright yellow core */}
          <radialGradient id={id('flameCore')} cx="50%" cy="75%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
          </radialGradient>

          {/* Fiery romantic heart gradient: red + orange + yellow */}
          <linearGradient id={id('warmHeartGrad')} x1="15%" y1="90%" x2="85%" y2="10%">
            <stop offset="0%" stopColor="#BE123C" />
            <stop offset="38%" stopColor="#E11D48" />
            <stop offset="68%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#FDE047" />
          </linearGradient>

          {/* Inner highlight for heart */}
          <radialGradient id={id('heartGlow')} cx="50%" cy="40%" r="58%">
            <stop offset="0%" stopColor="#FFF3B0" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FB923C" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
          </radialGradient>

          {/* Brass saucer holder */}
          <linearGradient id={id('holderGold')} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9A7130" />
            <stop offset="35%" stopColor="#F0CE86" />
            <stop offset="70%" stopColor="#C99848" />
            <stop offset="100%" stopColor="#7C5821" />
          </linearGradient>

          <filter id={id('softGlow')} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Saucer base */}
        <ellipse cx="100" cy="196" rx="54" ry="12" fill="rgba(0,0,0,0.45)" />
        <path
          d="M50,185 C50,198 150,198 150,185 L144,179 L56,179 Z"
          fill={`url(#${id('holderGold')})`}
        />
        <ellipse cx="100" cy="180" rx="45" ry="9" fill="#E6BE73" opacity="0.9" />

        {/* Candle pillar body */}
        <rect x="70" y="102" width="60" height="80" rx="10" fill={`url(#${id('waxBody')})`} />
        {/* Soft warm top reflection on wax from flame */}
        <rect x="70" y="102" width="60" height="28" rx="10" fill={`url(#${id('waxPool')})`} opacity="0.55" />

        {/* Melted wax drips */}
        <path
          d="M70,110 C76,118 82,115 84,129 C85,134 90,134 91,127 C92,116 99,115 103,121 C106,125 111,124 112,135 C113,142 120,141 121,132 C122,120 126,116 130,112 L130,104 L70,104 Z"
          fill="#FFF8EE"
          opacity="0.96"
        />
        <ellipse cx="100" cy="105" rx="30" ry="7.5" fill={`url(#${id('waxPool')})`} />

        {/* Delicate glowing wick */}
        <path d="M100,105 Q99,96 100,90" stroke="#3F271E" strokeWidth="2.8" strokeLinecap="round" fill="none" />

        {/* Flickering golden-orange-yellow flame */}
        <motion.g
          style={{ originX: '100px', originY: '92px' }}
          animate={{
            scaleY: [1, 1.09, 0.96, 1.06, 1],
            scaleX: [1, 0.94, 1.04, 0.97, 1],
            rotate: [0, -2.5, 2, -1.5, 0],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          filter={`url(#${id('softGlow')})`}
        >
          {/* Outer flame teardrop */}
          <path
            d="M100,38 C111,56 122,68 118,83 C115,93 107,97 100,97 C93,97 85,93 82,83 C78,68 89,56 100,38 Z"
            fill={`url(#${id('flameOuter')})`}
          />
          {/* Bright yellow-white core */}
          <path
            d="M100,60 C106,70 111,76 109,86 C107,92 103,94 100,94 C97,94 93,92 91,86 C89,76 94,70 100,60 Z"
            fill={`url(#${id('flameCore')})`}
          />
        </motion.g>

        {/* Glowing red-orange-yellow heart on the candle body */}
        <motion.g
          style={{ originX: '100px', originY: '146px' }}
          animate={{
            scale: [1, 1.08, 1, 1.05, 1],
          }}
          transition={{
            duration: 1.9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          filter={`url(#${id('softGlow')})`}
        >
          <path
            d="M100,164 C100,164 78,150 78,136 C78,128 84.5,123 91.5,123 C96,123 99,126 100,129 C101,126 104,123 108.5,123 C115.5,123 122,128 122,136 C122,150 100,164 100,164 Z"
            fill={`url(#${id('warmHeartGrad')})`}
          />
          <path
            d="M100,160 C100,160 82,148 82,136 C82,130.5 86.5,126.8 91.5,126.8 C95.2,126.8 98.3,129.2 100,132.2 C101.7,129.2 104.8,126.8 108.5,126.8 C113.5,126.8 118,130.5 118,136 C118,148 100,160 100,160 Z"
            fill={`url(#${id('heartGlow')})`}
          />
        </motion.g>

        {/* Tiny floating warm heart beside the flame */}
        <motion.g
          style={{ originX: '134px', originY: '54px' }}
          animate={{
            y: [0, -6, 0],
            scale: [1, 1.14, 1],
            opacity: [0.85, 1, 0.85],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          filter={`url(#${id('softGlow')})`}
        >
          <path
            d="M134,62 C134,62 123,55 123,48 C123,44.2 126,41.6 129.5,41.6 C131.6,41.6 133.2,43 134,44.6 C134.8,43 136.4,41.6 138.5,41.6 C142,41.6 145,44.2 145,48 C145,55 134,62 134,62 Z"
            fill={`url(#${id('warmHeartGrad')})`}
          />
        </motion.g>
      </svg>
    </div>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { FloatingEduAsset } from './PopAssets';

export function GrowthChartCity() {
  const bars = [
    { height: 34, color: '#A8D8CC', x: 38 },
    { height: 50, color: '#FFC107', x: 86 },
    { height: 68, color: '#FF5500', x: 134 },
    { height: 86, color: '#FF3975', x: 182 },
    { height: 100, color: '#09B5BD', x: 230 },
  ];

  return (
    <div className="relative rounded-2xl border-[3px] border-[#071C2C] shadow-[10px_10px_0_#071C2C] bg-[#FFF5E5] overflow-visible p-4 sm:p-6">
      {/* Floating custom PNG educational assets */}
      <FloatingEduAsset
        asset="graduationCap"
        alt=""
        className="absolute -top-7 -left-4 w-16 sm:w-20 z-20 pointer-events-none"
        duration="7s"
      />
      <FloatingEduAsset
        asset="books"
        alt=""
        className="absolute -bottom-6 -right-3 w-16 sm:w-24 z-20 pointer-events-none"
        variant="alt"
        delay="1s"
      />

      <div className="overflow-hidden rounded-xl">
        <svg
          viewBox="0 0 380 265"
          fill="none"
          role="img"
          aria-label="Gráfico geométrico animado de crecimiento de matrículas integrado en una ciudad"
          className="w-full h-auto block"
        >
          {/* Geometric sky blocks */}
          <rect x="260" y="18" width="95" height="190" fill="#A8D8CC" />
          <rect x="305" y="42" width="60" height="170" fill="#09B5BD" opacity="0.55" />

          {/* Rising golden sun */}
          <circle
            cx="148"
            cy="142"
            r="98"
            fill="#FFC107"
            className="animate-sun-rise"
            style={{ transformOrigin: '148px 142px' }}
          />

          {/* Distant building silhouettes with glowing windows */}
          <rect x="278" y="96" width="44" height="142" fill="#071C2C" />
          <rect x="290" y="112" width="7" height="10" fill="#FFC107" className="animate-window-glow" />
          <rect x="304" y="112" width="7" height="10" fill="#09B5BD" className="animate-window-glow" style={{ animationDelay: '1.5s' }} />
          <rect x="290" y="134" width="7" height="10" fill="#FFF5E5" className="animate-window-glow" style={{ animationDelay: '2.4s' }} />
          <rect x="320" y="128" width="48" height="110" fill="#FF5500" stroke="#071C2C" strokeWidth="3" />
          <rect x="332" y="144" width="8" height="11" fill="#FFC107" className="animate-window-glow" style={{ animationDelay: '0.8s' }} />
          <rect x="348" y="144" width="8" height="11" fill="#071C2C" />

          {/* Animated growing bars */}
          {bars.map((bar, idx) => {
            const barHeight = bar.height * 1.5;
            const yTop = 236 - barHeight;
            return (
              <motion.rect
                key={bar.x}
                x={bar.x}
                y={yTop}
                width="36"
                height={barHeight}
                rx="4"
                fill={bar.color}
                stroke="#071C2C"
                strokeWidth="3"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: `${bar.x + 18}px 236px` }}
              />
            );
          })}

          {/* Self-drawing curved upward arrow */}
          <motion.path
            d="M28 192 C110 176 196 122 284 42"
            stroke="#071C2C"
            strokeWidth="9"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.2 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.polygon
            points="296,30 264,41 285,64"
            fill="#071C2C"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.35, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '282px 45px' }}
          />

          {/* Ground base */}
          <rect x="0" y="236" width="380" height="29" fill="#071C2C" />
          <rect x="18" y="248" width="90" height="5" rx="2.5" fill="#09B5BD" />
          <rect x="132" y="248" width="54" height="5" rx="2.5" fill="#FFC107" />
          <rect x="210" y="248" width="120" height="5" rx="2.5" fill="#FF5500" />
        </svg>
      </div>
    </div>
  );
}

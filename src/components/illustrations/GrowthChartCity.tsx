import React from 'react';
import { motion } from 'motion/react';
import { FloatingEduAsset } from './PopAssets';

export function GrowthChartCity() {
  const bars = [
    { height: 34, color: '#A8D8CC', x: 38 },
    { height: 50, color: '#FFC107', x: 88 },
    { height: 68, color: '#FF5500', x: 138 },
    { height: 86, color: '#FF3975', x: 188 },
    { height: 104, color: '#09B5BD', x: 238 },
  ];

  return (
    <div className="relative overflow-visible w-full max-w-[640px] mx-auto lg:ml-auto lg:mr-0">
      {/* Floating custom PNG educational assets directly in the open space */}
      <FloatingEduAsset
        asset="graduationCap"
        alt=""
        className="absolute -top-6 left-4 sm:left-8 w-16 sm:w-22 z-20 pointer-events-none"
        duration="7s"
      />
      <FloatingEduAsset
        asset="books"
        alt=""
        className="hidden sm:block absolute -top-2 -right-3 w-20 sm:w-24 z-20 pointer-events-none"
        variant="alt"
        delay="1.1s"
      />

      <svg
        viewBox="0 0 430 300"
        fill="none"
        role="img"
        aria-label="Gráfico geométrico animado de crecimiento de matrículas integrado en una ciudad"
        className="w-full h-auto block overflow-visible"
      >
        {/* Open geometric sky blocks behind the chart */}
        <rect x="290" y="18" width="108" height="230" fill="#A8D8CC" className="animate-block-shift-alt" />
        <rect x="336" y="48" width="68" height="205" fill="#09B5BD" opacity="0.6" className="animate-block-shift" />

        {/* Large rising golden sun */}
        <circle
          cx="158"
          cy="168"
          r="122"
          fill="#FFC107"
          className="animate-sun-rise"
          style={{ transformOrigin: '158px 168px' }}
        />

        {/* Subtle translucent overlapping circle */}
        <circle
          cx="256"
          cy="94"
          r="46"
          fill="#FF3975"
          fillOpacity="0.4"
          className="animate-breathe"
          style={{ transformOrigin: '256px 94px', animationDelay: '1.5s' }}
        />

        {/* Distant building silhouettes with glowing windows */}
        <rect x="312" y="106" width="48" height="166" fill="#071C2C" />
        <rect x="325" y="124" width="7" height="11" fill="#FFC107" className="animate-window-glow" />
        <rect x="340" y="124" width="7" height="11" fill="#09B5BD" className="animate-window-glow" style={{ animationDelay: '1.5s' }} />
        <rect x="325" y="148" width="7" height="11" fill="#FFF5E5" className="animate-window-glow" style={{ animationDelay: '2.4s' }} />
        <rect x="358" y="142" width="52" height="130" fill="#FF5500" stroke="#071C2C" strokeWidth="3.5" />
        <rect x="371" y="160" width="8" height="12" fill="#FFC107" className="animate-window-glow" style={{ animationDelay: '0.8s' }} />
        <rect x="387" y="160" width="8" height="12" fill="#071C2C" />
        <rect x="371" y="186" width="8" height="12" fill="#FFF5E5" className="animate-window-glow" style={{ animationDelay: '3s' }} />

        {/* Animated growing bars (visible by default, smoothly lifts to full height) */}
        {bars.map((bar, idx) => {
          const barHeight = bar.height * 1.65;
          const yTop = 272 - barHeight;
          return (
            <motion.rect
              key={bar.x}
              x={bar.x}
              y={yTop}
              width="40"
              height={barHeight}
              rx="4"
              fill={bar.color}
              stroke="#071C2C"
              strokeWidth="3.5"
              initial={{ scaleY: 0.78, opacity: 1 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: `${bar.x + 20}px 272px` }}
            />
          );
        })}

        {/* Self-drawing curved upward arrow (visible baseline before scrolling) */}
        <motion.path
          d="M22 216 C116 196 208 134 304 42"
          stroke="#071C2C"
          strokeWidth="10"
          strokeLinecap="round"
          initial={{ pathLength: 0.4, opacity: 0.9 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.polygon
          points="318,28 282,41 305,66"
          fill="#071C2C"
          initial={{ scale: 0.9, opacity: 0.95 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '302px 46px' }}
        />

        {/* Ground base integrated seamlessly */}
        <rect x="0" y="272" width="430" height="16" rx="4" fill="#071C2C" />
        <rect x="20" y="277" width="96" height="5" rx="2.5" fill="#09B5BD" />
        <rect x="138" y="277" width="58" height="5" rx="2.5" fill="#FFC107" />
        <rect x="220" y="277" width="132" height="5" rx="2.5" fill="#FF5500" />
      </svg>
    </div>
  );
}

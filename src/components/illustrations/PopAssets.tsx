import React from 'react';

export const POP_ASSETS = {
  londonSkyline: '/assets/aistudio/london-skyline_29aea4c7.png',
  newYorkSkyline: '/assets/aistudio/new-york-skyline_6f2f9f3d.png',
  sydneySkyline: '/assets/aistudio/sydney-skyline_5eca9e45.png',
  parisSkyline: '/assets/aistudio/paris-skyline_9f2b5f4a.png',
  londonBus: '/assets/aistudio/london-bus_8a97e7f0.png',
  cloudLarge: '/assets/aistudio/cloud-large_a7bf7886.png',
  cloudSmall: '/assets/aistudio/cloud-small_b7d71a62.png',
  birdOrange: '/assets/aistudio/bird-orange_a3635ff9.png',
  birdPink: '/assets/aistudio/bird-pink_8ab41732.png',
  birdTeal: '/assets/aistudio/bird-teal_e47ee237.png',
  graduationCap: '/assets/aistudio/graduation-cap_e343f6c5.png',
  certificate: '/assets/aistudio/certificate_19e6aeea.png',
  books: '/assets/aistudio/books_5121f7c4.png',
  lingoCasual: '/assets/aistudio/lingo-casual_4c8eb84e.png',
  lingoAutomation: '/assets/aistudio/lingo-automation_dbbfbd08.png',
  lingoCertificates: '/assets/aistudio/lingo-certificates_054c5b4e.png',
} as const;

interface DriftingCloudProps {
  size?: 'large' | 'small';
  className?: string;
  reverse?: boolean;
  duration?: string;
  delay?: string;
  flip?: boolean;
}

export function DriftingCloud({
  size = 'small',
  className = '',
  reverse = false,
  duration,
  delay = '0s',
  flip = false,
}: DriftingCloudProps) {
  const isSmall = size === 'small';
  return (
    <img
      src={isSmall ? POP_ASSETS.cloudSmall : POP_ASSETS.cloudLarge}
      alt=""
      aria-hidden="true"
      loading="lazy"
      draggable={false}
      className={`${
        reverse ? 'animate-drift-reverse' : 'animate-drift-slow'
      } pointer-events-none select-none object-contain ${className}`}
      style={{
        animationDuration: duration,
        animationDelay: delay,
        transform: flip ? 'scaleX(-1)' : undefined,
        // Mask the tiny stray arc on the top-left corner of cloud-small_b7d71a62.png
        clipPath: isSmall
          ? 'polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 38%, 22% 38%)'
          : undefined,
      }}
    />
  );
}

interface FlyingBirdProps {
  color: 'orange' | 'pink' | 'teal';
  className?: string;
  direction?: 'ltr' | 'rtl';
  duration?: string;
  delay?: string;
}

export function FlyingBird({
  color,
  className = '',
  direction = 'ltr',
  duration = '20s',
  delay = '0s',
}: FlyingBirdProps) {
  const srcMap = {
    orange: POP_ASSETS.birdOrange,
    pink: POP_ASSETS.birdPink,
    teal: POP_ASSETS.birdTeal,
  };

  return (
    <img
      src={srcMap[color]}
      alt=""
      aria-hidden="true"
      loading="lazy"
      draggable={false}
      className={`${
        direction === 'ltr' ? 'animate-bird-fly-ltr' : 'animate-bird-fly-rtl'
      } pointer-events-none select-none object-contain ${className}`}
      style={{
        animationDuration: duration,
        animationDelay: delay,
      }}
    />
  );
}

interface FloatingEduAssetProps {
  asset: 'graduationCap' | 'certificate' | 'books';
  alt: string;
  className?: string;
  variant?: 'primary' | 'alt';
  delay?: string;
  duration?: string;
}

export function FloatingEduAsset({
  asset,
  alt,
  className = '',
  variant = 'primary',
  delay = '0s',
  duration,
}: FloatingEduAssetProps) {
  return (
    <img
      src={POP_ASSETS[asset]}
      alt={alt}
      loading="lazy"
      draggable={false}
      className={`${
        variant === 'primary' ? 'animate-edu-float' : 'animate-edu-float-alt'
      } select-none object-contain drop-shadow-[4px_4px_0_rgba(7,28,44,0.18)] ${className}`}
      style={{
        animationDelay: delay,
        animationDuration: duration,
      }}
    />
  );
}

import React from 'react';

interface GeoCloudProps {
  className?: string;
  color?: string;
  outline?: boolean;
  reverse?: boolean;
  delay?: string;
}

export function GeoCloud({
  className = '',
  color = '#FFF5E5',
  outline = false,
  reverse = false,
  delay = '0s',
}: GeoCloudProps) {
  return (
    <svg
      viewBox="0 0 180 68"
      fill="none"
      aria-hidden="true"
      className={`${reverse ? 'animate-drift-reverse' : 'animate-drift-slow'} pointer-events-none select-none ${className}`}
      style={{ animationDelay: delay }}
    >
      <path
        d="M22 60H156C166 60 173 53 173 44C173 35 166 29 157 29C155 18 145 10 133 10C125 10 118 14 113 20C106 9 93 4 79 8C67 11 58 21 56 33C49 30 40 31 34 36C27 36 16 40 16 50C16 56 18 60 22 60Z"
        fill={color}
        stroke={outline ? '#071C2C' : 'none'}
        strokeWidth={outline ? 3 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface FlyingBirdsProps {
  className?: string;
  color?: string;
  delay?: string;
}

export function FlyingBirds({
  className = '',
  color = '#071C2C',
  delay = '0s',
}: FlyingBirdsProps) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      aria-hidden="true"
      className={`animate-bird-glide pointer-events-none select-none ${className}`}
      style={{ animationDelay: delay }}
    >
      <g className="animate-bird-wing" style={{ animationDelay: '0s' }}>
        <path
          d="M14 20 Q20 12 26 19 Q32 12 38 20"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <g className="animate-bird-wing" style={{ animationDelay: '0.28s' }}>
        <path
          d="M48 11 Q53 5 58 10 Q63 5 68 11"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <g className="animate-bird-wing" style={{ animationDelay: '0.52s' }}>
        <path
          d="M84 26 Q88 21 92 25 Q96 21 100 26"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

interface PopSunProps {
  className?: string;
  color?: string;
  ringColor?: string;
  delay?: string;
}

export function PopSun({
  className = '',
  color = '#FFC107',
  ringColor,
  delay = '0s',
}: PopSunProps) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-full animate-sun-rise pointer-events-none select-none ${className}`}
      style={{
        backgroundColor: color,
        animationDelay: delay,
        boxShadow: ringColor ? `inset 0 0 0 10px ${ringColor}` : undefined,
      }}
    />
  );
}

interface GeoCircleProps {
  className?: string;
  color: string;
  animation?: 'breathe' | 'float' | 'orbit' | 'orbit-reverse' | 'sun-rise' | 'none';
  delay?: string;
  duration?: string;
  opacity?: number;
  style?: React.CSSProperties;
}

export function GeoCircle({
  className = '',
  color,
  animation = 'breathe',
  delay = '0s',
  duration,
  opacity = 1,
  style,
}: GeoCircleProps) {
  const animMap = {
    breathe: 'animate-breathe',
    float: 'animate-float',
    orbit: 'animate-orbit',
    'orbit-reverse': 'animate-orbit-reverse',
    'sun-rise': 'animate-sun-rise',
    none: '',
  };

  return (
    <div
      aria-hidden="true"
      className={`rounded-full pointer-events-none select-none ${animMap[animation]} ${className}`}
      style={{
        backgroundColor: color,
        opacity,
        animationDelay: delay,
        animationDuration: duration,
        ...style,
      }}
    />
  );
}

import React from 'react';

interface WindowSlot {
  x: number;
  y: number;
  w?: number;
  h?: number;
  color?: string;
  delay?: string;
}

const LitWindow = ({ x, y, w = 8, h = 11, color = '#FFC107', delay = '0s' }: WindowSlot) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={1}
    fill={color}
    className="animate-window-glow"
    style={{ animationDelay: delay }}
  />
);

/**
 * Big Ben, Parliament, arched bridge, golden sun, clouds, flying birds,
 * and traveling red London double-decker bus for the Hero section.
 */
export function LondonHeroScene({
  parallaxX = 0,
  parallaxY = 0,
}: {
  parallaxX?: number;
  parallaxY?: number;
}) {
  return (
    <svg
      viewBox="0 0 640 480"
      fill="none"
      role="img"
      aria-label="Ilustración geométrica animada de Londres con Big Ben, autobús rojo y cielo internacional"
      className="w-full h-auto block overflow-visible"
    >
      {/* Background overlapping geometric poster blocks */}
      <g
        style={{
          transform: `translate3d(${parallaxX * 8}px, ${parallaxY * 5}px, 0)`,
          transition: 'transform 260ms ease-out',
        }}
      >
        <rect x="30" y="55" width="120" height="230" fill="#A8D8CC" />
        <rect x="505" y="135" width="120" height="190" fill="#FF3975" opacity="0.9" />
        <rect x="545" y="95" width="90" height="150" fill="#FF5500" opacity="0.88" />
        <path d="M510 155 A70 70 0 0 1 650 155 Z" fill="#FFC107" />
        {/* Rising golden sun behind dashboard and Big Ben */}
        <g className="animate-sun-rise" style={{ transformOrigin: '295px 175px' }}>
          <circle cx="295" cy="175" r="118" fill="#FFC107" />
          <circle cx="295" cy="175" r="136" stroke="#FFC107" strokeWidth="3" strokeDasharray="8 10" opacity="0.55" />
        </g>
        {/* Translucent overlapping turquoise circle creating rich green intersection */}
        <circle
          cx="185"
          cy="195"
          r="56"
          fill="#09B5BD"
          fillOpacity="0.55"
          className="animate-breathe"
          style={{ transformOrigin: '185px 195px', animationDelay: '1.5s' }}
        />
        {/* Small orbiting geometric circle */}
        <circle
          cx="438"
          cy="86"
          r="11"
          fill="#FF3975"
          className="animate-orbit"
          style={{ transformOrigin: '438px 86px' }}
        />
        <circle
          cx="124"
          cy="108"
          r="8"
          fill="#FF5500"
          className="animate-orbit-reverse"
          style={{ transformOrigin: '124px 108px' }}
        />
      </g>

      {/* Drifting clouds */}
      <g className="animate-drift-slow">
        <path
          d="M365 92H492C502 92 509 85 509 76C509 67 501 61 492 61C489 49 478 41 466 41C458 41 451 45 446 51C438 41 422 38 411 45C401 50 396 60 395 69C386 67 377 71 373 79C366 79 360 83 360 87C360 90 362 92 365 92Z"
          fill="#FFF5E5"
        />
      </g>
      <g className="animate-drift-reverse" style={{ animationDelay: '3s' }}>
        <path
          d="M72 162H184C193 162 200 156 200 148C200 140 193 135 185 135C182 124 172 117 161 117C153 117 146 121 142 126C134 118 121 116 112 122C104 127 100 135 99 142C91 140 83 144 80 150C73 150 68 154 68 158C68 160 70 162 72 162Z"
          fill="#FFF5E5"
          opacity="0.95"
        />
      </g>

      {/* Small flying birds across the sky */}
      <g className="animate-bird-glide" style={{ animationDuration: '19s' }}>
        <g className="animate-bird-wing">
          <path d="M55 110 Q60 103 65 109 Q70 103 75 110" stroke="#071C2C" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <g className="animate-bird-wing" style={{ animationDelay: '0.35s' }}>
          <path d="M84 96 Q88 91 92 95 Q96 91 100 96" stroke="#071C2C" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>

      {/* Distant cityscape backdrop */}
      <g
        style={{
          transform: `translate3d(${parallaxX * -4}px, ${parallaxY * -2}px, 0)`,
          transition: 'transform 260ms ease-out',
        }}
      >
        <rect x="40" y="290" width="54" height="145" fill="#071C2C" />
        <LitWindow x={52} y={308} color="#FFC107" delay="0.8s" />
        <LitWindow x={70} y={308} color="#09B5BD" delay="2.1s" />
        <LitWindow x={52} y={330} color="#FFC107" delay="3.4s" />
        <rect x="92" y="325" width="44" height="110" fill="#007D8C" stroke="#071C2C" strokeWidth="3" />
        <rect x="136" y="265" width="60" height="170" fill="#FF5500" stroke="#071C2C" strokeWidth="3" />
        <LitWindow x={150} y={282} color="#FFC107" delay="1.2s" />
        <LitWindow x={172} y={282} color="#FFF5E5" delay="2.6s" />
        <LitWindow x={150} y={308} color="#FFF5E5" delay="4s" />

        {/* Big Ben (Elizabeth Tower) */}
        <g transform="translate(422, 22)">
          {/* Spire */}
          <polygon points="44,0 31,42 57,42" fill="#071C2C" />
          <line x1="44" y1="-12" x2="44" y2="6" stroke="#071C2C" strokeWidth="3" strokeLinecap="round" />
          <circle cx="44" cy="-12" r="3.5" fill="#FF3975" className="animate-beacon-pulse" />
          {/* Upper roof tier */}
          <polygon points="24,78 32,42 56,42 64,78" fill="#09B5BD" stroke="#071C2C" strokeWidth="3" strokeLinejoin="round" />
          <rect x="34" y="54" width="6" height="12" fill="#FFC107" />
          <rect x="48" y="54" width="6" height="12" fill="#FFC107" />
          {/* Clock housing */}
          <rect x="16" y="78" width="56" height="60" fill="#FF5500" stroke="#071C2C" strokeWidth="3.5" />
          {/* Cream clock dial with live moving hands */}
          <circle cx="44" cy="108" r="21" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" />
          <circle cx="44" cy="108" r="16" stroke="#071C2C" strokeWidth="1.2" strokeDasharray="2 6.4" />
          {/* Hour hand */}
          <g className="animate-clock-hour" style={{ transformOrigin: '44px 108px' }}>
            <line x1="44" y1="108" x2="44" y2="96" stroke="#071C2C" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Minute hand */}
          <g className="animate-clock-minute" style={{ transformOrigin: '44px 108px' }}>
            <line x1="44" y1="108" x2="44" y2="92" stroke="#FF5500" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <circle cx="44" cy="108" r="2.8" fill="#071C2C" />
          {/* Tower shaft */}
          <rect x="20" y="138" width="48" height="270" fill="#09B5BD" stroke="#071C2C" strokeWidth="3.5" />
          {/* Vertical gothic ribs */}
          <rect x="29" y="156" width="7" height="165" fill="#007D8C" stroke="#071C2C" strokeWidth="2" />
          <rect x="40.5" y="156" width="7" height="165" fill="#FFC107" stroke="#071C2C" strokeWidth="2" />
          <rect x="52" y="156" width="7" height="165" fill="#007D8C" stroke="#071C2C" strokeWidth="2" />
          <rect x="16" y="198" width="56" height="8" fill="#071C2C" />
          <rect x="16" y="268" width="56" height="8" fill="#071C2C" />
          <LitWindow x={30} y={340} w={8} h={16} color="#FFC107" delay="0.4s" />
          <LitWindow x={50} y={340} w={8} h={16} color="#FFF5E5" delay="2.4s" />
        </g>

        {/* Palace of Westminster / adjacent wing */}
        <g transform="translate(502, 185)">
          <polygon points="10,48 20,18 30,48" fill="#071C2C" />
          <polygon points="62,48 74,10 86,48" fill="#071C2C" />
          <polygon points="102,48 112,24 122,48" fill="#071C2C" />
          <rect x="0" y="48" width="132" height="185" fill="#FFC107" stroke="#071C2C" strokeWidth="3.5" />
          <rect x="0" y="96" width="132" height="8" fill="#071C2C" />
          <rect x="0" y="148" width="132" height="8" fill="#071C2C" />
          {[14, 34, 54, 74, 94, 112].map((wx, i) => (
            <React.Fragment key={wx}>
              <LitWindow x={wx} y={64} w={9} h={20} color={i % 2 === 0 ? '#071C2C' : '#FF5500'} delay={`${i * 0.6}s`} />
              <LitWindow x={wx} y={114} w={9} h={22} color={i % 2 === 1 ? '#071C2C' : '#FFF5E5'} delay={`${i * 0.8 + 0.3}s`} />
            </React.Fragment>
          ))}
        </g>
      </g>

      {/* Water band under bridge */}
      <rect x="0" y="406" width="640" height="74" fill="#007D8C" />
      <rect x="0" y="438" width="640" height="42" fill="#071C2C" />

      {/* Arched London Bridge (behind moving bus lane) */}
      <path
        d="M0 374 H640 V418 H590 A46 46 0 0 0 498 418 H446 A52 52 0 0 0 342 418 H286 A50 50 0 0 0 186 418 H134 A46 46 0 0 0 42 418 H0 Z"
        fill="#09B5BD"
        stroke="#071C2C"
        strokeWidth="3.5"
      />
      {/* Bridge deck stripe */}
      <rect x="0" y="366" width="640" height="14" fill="#071C2C" />
      <rect x="0" y="370" width="640" height="3" fill="#FFF5E5" opacity="0.65" />

      {/* Clipped road lane for the London Double-Decker Bus */}
      <clipPath id="bus-lane-clip">
        <rect x="0" y="275" width="640" height="115" />
      </clipPath>
      <g clipPath="url(#bus-lane-clip)">
        <g className="animate-bus-travel">
          <g transform="translate(80, 294)">
            {/* Bus body */}
            <rect x="0" y="8" width="128" height="66" rx="10" fill="#FF3D14" stroke="#071C2C" strokeWidth="3.5" />
            {/* Cream center stripe */}
            <rect x="2" y="39" width="124" height="8" fill="#FFF5E5" />
            {/* Upper deck windows */}
            {[10, 32, 54, 76, 98].map((bx) => (
              <rect key={`u-${bx}`} x={bx} y="16" width="17" height="17" rx="3" fill="#FFC107" stroke="#071C2C" strokeWidth="2.5" />
            ))}
            {/* Lower deck windows */}
            {[10, 32, 54, 76].map((bx) => (
              <rect key={`l-${bx}`} x={bx} y="51" width="17" height="14" rx="2.5" fill="#A8D8CC" stroke="#071C2C" strokeWidth="2.5" />
            ))}
            {/* Door */}
            <rect x="100" y="49" width="18" height="24" rx="2" fill="#071C2C" />
            {/* Headlight */}
            <circle cx="123" cy="63" r="4" fill="#FFC107" stroke="#071C2C" strokeWidth="2" />
            {/* Route badge */}
            <rect x="6" y="1" width="38" height="9" rx="3" fill="#071C2C" />
            {/* Wheels */}
            <circle cx="28" cy="74" r="11" fill="#071C2C" />
            <circle cx="28" cy="74" r="4.5" fill="#FFF5E5" />
            <circle cx="98" cy="74" r="11" fill="#071C2C" />
            <circle cx="98" cy="74" r="4.5" fill="#FFF5E5" />
          </g>
        </g>
      </g>

      {/* Subtle shimmering river bars */}
      <g opacity="0.6">
        <rect x="70" y="424" width="64" height="4" rx="2" fill="#A8D8CC" className="animate-drift-slow" />
        <rect x="275" y="452" width="84" height="4" rx="2" fill="#09B5BD" className="animate-drift-reverse" />
        <rect x="468" y="426" width="52" height="4" rx="2" fill="#FFC107" className="animate-drift-slow" style={{ animationDelay: '2s' }} />
      </g>
    </svg>
  );
}

/**
 * Geometric Statue of Liberty with glowing flickering torch and rising sun
 */
export function StatueOfLibertyIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 210 350"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Golden sun halo */}
      <circle cx="88" cy="78" r="64" fill="#FFC107" className="animate-sun-rise" style={{ transformOrigin: '88px 78px' }} />
      {/* Torch flame */}
      <g className="animate-flame-flicker" style={{ transformOrigin: '42px 36px' }}>
        <path d="M42 6 C50 22 54 30 42 40 C30 30 34 22 42 6Z" fill="#FF5500" stroke="#071C2C" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M42 18 C46 25 47 31 42 36 C37 31 38 25 42 18Z" fill="#FFC107" />
      </g>
      {/* Torch handle */}
      <polygon points="34,40 50,40 46,54 38,54" fill="#071C2C" />
      <rect x="39" y="54" width="6" height="58" fill="#A8D8CC" stroke="#071C2C" strokeWidth="3" />
      {/* Raised arm */}
      <polygon points="37,96 52,96 76,144 58,150" fill="#A8D8CC" stroke="#071C2C" strokeWidth="3.5" strokeLinejoin="round" />
      {/* Crown rays */}
      <g stroke="#071C2C" strokeWidth="2.5" strokeLinejoin="round">
        <polygon points="78,94 64,66 86,88" fill="#09B5BD" />
        <polygon points="91,86 91,54 101,84" fill="#09B5BD" />
        <polygon points="104,84 118,58 112,88" fill="#09B5BD" />
        <polygon points="116,90 138,72 122,100" fill="#09B5BD" />
      </g>
      {/* Head */}
      <ellipse cx="99" cy="108" rx="16" ry="20" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" />
      <path d="M84 99 Q99 88 114 99" stroke="#071C2C" strokeWidth="4" fill="none" />
      {/* Robe body */}
      <path d="M72 132 L126 132 L138 256 L58 256 Z" fill="#A8D8CC" stroke="#071C2C" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M96 132 L82 256 M108 132 L114 256 M76 168 L130 198" stroke="#071C2C" strokeWidth="2.8" />
      {/* Tablet */}
      <rect x="120" y="156" width="26" height="36" rx="2" transform="rotate(14 133 174)" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3" />
      {/* Pedestal */}
      <rect x="52" y="256" width="90" height="18" fill="#071C2C" />
      <rect x="60" y="274" width="74" height="76" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" />
      <rect x="74" y="294" width="12" height="30" fill="#071C2C" />
      <rect x="94" y="294" width="12" height="30" fill="#071C2C" />
      <rect x="114" y="294" width="10" height="30" fill="#071C2C" />
    </svg>
  );
}

/**
 * Toronto CN Tower inspired geometric skyline for the Services section
 */
export function ModernTowerSkyline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 380"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="110" cy="84" r="68" fill="#FFC107" className="animate-sun-rise" style={{ transformOrigin: '110px 84px' }} />
      {/* Spire */}
      <line x1="126" y1="6" x2="126" y2="76" stroke="#071C2C" strokeWidth="4" strokeLinecap="round" />
      <circle cx="126" cy="8" r="5" fill="#FF3975" className="animate-beacon-pulse" />
      {/* Observation pod */}
      <ellipse cx="126" cy="100" rx="34" ry="16" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" />
      <rect x="98" y="96" width="56" height="8" rx="4" fill="#071C2C" />
      <ellipse cx="126" cy="112" rx="18" ry="8" fill="#09B5BD" stroke="#071C2C" strokeWidth="3" />
      {/* Shaft */}
      <polygon points="118,118 134,118 144,348 108,348" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" />
      <line x1="126" y1="120" x2="126" y2="348" stroke="#071C2C" strokeWidth="3" />
      {/* Surrounding buildings */}
      <rect x="18" y="254" width="54" height="126" fill="#FF3975" stroke="#071C2C" strokeWidth="3.5" />
      <LitWindow x={30} y={274} color="#FFC107" delay="0.6s" />
      <LitWindow x={48} y={274} color="#FFF5E5" delay="2.2s" />
      <LitWindow x={30} y={298} color="#FFF5E5" delay="1.4s" />
      <rect x="64" y="286" width="44" height="94" fill="#FFC107" stroke="#071C2C" strokeWidth="3.5" />
      <rect x="150" y="236" width="52" height="144" fill="#071C2C" />
      <LitWindow x={164} y={254} color="#09B5BD" delay="1.1s" />
      <LitWindow x={182} y={254} color="#FFC107" delay="3.2s" />
      <LitWindow x={164} y={282} color="#FFC107" delay="0.2s" />
      <rect x="136" y="308" width="46" height="72" fill="#FF5500" stroke="#071C2C" strokeWidth="3.5" />
    </svg>
  );
}

/**
 * Geometric Sydney Opera House inspired sails
 */
export function SydneyOperaHouseIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Shells */}
      <path d="M18 110 C22 72 48 48 76 38 C64 68 62 90 66 110 Z" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M62 110 C68 60 100 32 134 20 C118 58 116 86 122 110 Z" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M114 110 C122 50 156 20 198 8 C178 52 174 82 182 110 Z" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M174 110 C186 76 210 56 238 48 C226 76 226 94 230 110 Z" fill="#FFF5E5" stroke="#071C2C" strokeWidth="3.5" strokeLinejoin="round" />
      {/* Inner shadow accents */}
      <path d="M134 110 C148 76 168 48 188 26 L180 110 Z" fill="#A8D8CC" stroke="#071C2C" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M84 110 C96 78 114 52 128 38 L120 110 Z" fill="#09B5BD" opacity="0.55" />
      {/* Harbor plinth */}
      <rect x="0" y="110" width="280" height="30" fill="#071C2C" />
      <rect x="14" y="122" width="60" height="4" rx="2" fill="#09B5BD" className="animate-drift-slow" />
      <rect x="172" y="122" width="76" height="4" rx="2" fill="#FFC107" className="animate-drift-reverse" />
    </svg>
  );
}

/**
 * Geometric Eiffel Tower with glowing beacon and golden sun
 */
export function EiffelTowerIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 210 320"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="96" cy="90" r="66" fill="#FFC107" className="animate-sun-rise" style={{ transformOrigin: '96px 90px' }} />
      {/* Antenna */}
      <line x1="100" y1="6" x2="100" y2="34" stroke="#071C2C" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="8" r="5" fill="#FF5500" className="animate-beacon-pulse" />
      {/* Main tower silhouette */}
      <path
        d="M100 32 L112 126 L132 216 L168 308 L130 308 A30 30 0 0 0 70 308 L32 308 L68 216 L88 126 Z"
        fill="#FF5500"
        stroke="#071C2C"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Observation decks */}
      <rect x="76" y="122" width="48" height="10" fill="#071C2C" />
      <rect x="58" y="210" width="84" height="12" fill="#071C2C" />
      {/* Inner cutouts */}
      <polygon points="100,66 106,120 94,120" fill="#FFC107" stroke="#071C2C" strokeWidth="2.5" />
      <polygon points="86,142 114,142 122,202 78,202" fill="#071C2C" />
      <line x1="82" y1="172" x2="118" y2="172" stroke="#FFC107" strokeWidth="3" />
      <line x1="100" y1="142" x2="100" y2="202" stroke="#FFC107" strokeWidth="3" />
      {/* Arch base */}
      <path d="M72 308 A28 32 0 0 1 128 308" fill="#071C2C" />
      <rect x="24" y="308" width="152" height="12" fill="#071C2C" />
    </svg>
  );
}

/**
 * Reusable geometric cityscape cluster with occasionally glowing windows
 */
export function CitySkylineCluster({
  className = '',
  flip = false,
  palette = ['#071C2C', '#FF5500', '#09B5BD', '#FFC107', '#FF3975'],
}: {
  className?: string;
  flip?: boolean;
  palette?: string[];
}) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <rect x="0" y="54" width="52" height="126" fill={palette[0]} />
      <LitWindow x={12} y={72} color="#FFC107" delay="0.3s" />
      <LitWindow x={30} y={72} color="#FFF5E5" delay="1.8s" />
      <LitWindow x={12} y={96} color="#09B5BD" delay="2.9s" />
      <LitWindow x={30} y={122} color="#FFC107" delay="0.9s" />

      <rect x="48" y="18" width="58" height="162" fill={palette[1]} stroke="#071C2C" strokeWidth="3.5" />
      <LitWindow x={62} y={38} color="#FFC107" delay="1.2s" />
      <LitWindow x={82} y={38} color="#FFF5E5" delay="3.1s" />
      <LitWindow x={62} y={64} color="#071C2C" delay="2.4s" />
      <LitWindow x={82} y={92} color="#FFC107" delay="0.5s" />

      <rect x="102" y="84" width="48" height="96" fill={palette[2]} stroke="#071C2C" strokeWidth="3.5" />
      <LitWindow x={114} y={102} color="#FFF5E5" delay="2.0s" />
      <LitWindow x={130} y={102} color="#071C2C" delay="0.7s" />

      <rect x="148" y="42" width="52" height="138" fill={palette[3]} stroke="#071C2C" strokeWidth="3.5" />
      <LitWindow x={160} y={60} color="#071C2C" delay="1.5s" />
      <LitWindow x={178} y={60} color="#FFF5E5" delay="3.6s" />
      <LitWindow x={160} y={88} color="#FF5500" delay="0.4s" />

      <rect x="196" y="96" width="54" height="84" fill={palette[4]} stroke="#071C2C" strokeWidth="3.5" />
      <LitWindow x={210} y={114} color="#FFC107" delay="2.7s" />
      <LitWindow x={228} y={114} color="#071C2C" delay="1.1s" />
    </svg>
  );
}

import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Check, MessageCircle, Sparkles, Award } from 'lucide-react';
import { POP_ASSETS } from './PopAssets';
import { useMouseParallax } from '../../hooks/useMouseParallax';

export type CharacterVariant = 'casual' | 'automation' | 'certificates';

interface BrandCharacterProps {
  variant: CharacterVariant;
  speechText?: string;
  className?: string;
  speechPosition?: 'top-right' | 'top-left';
  ambientDuration?: string;
  ambientDelay?: string;
  parallaxStrength?: number;
}

const CHARACTER_CONFIG: Record<
  CharacterVariant,
  {
    src: string;
    alt: string;
    bubbleBg: string;
    bubbleShadow: string;
    accentColor: string;
  }
> = {
  casual: {
    src: POP_ASSETS.lingoCasual,
    alt: 'Consultora digital de Lingo Code presentando las soluciones para academias',
    bubbleBg: '#FFF5E5',
    bubbleShadow: '#FFC107',
    accentColor: '#FFC107',
  },
  automation: {
    src: POP_ASSETS.lingoAutomation,
    alt: 'Especialista en automatización de Lingo Code mostrando WhatsApp y crecimiento',
    bubbleBg: '#FFF5E5',
    bubbleShadow: '#09B5BD',
    accentColor: '#09B5BD',
  },
  certificates: {
    src: POP_ASSETS.lingoCertificates,
    alt: 'Especialista académica de Lingo Code sosteniendo un diploma certificado',
    bubbleBg: '#FFF5E5',
    bubbleShadow: '#FF3975',
    accentColor: '#FF3975',
  },
};

export function BrandCharacter({
  variant,
  speechText,
  className = '',
  speechPosition = 'top-right',
  ambientDuration = '8s',
  ambientDelay = '0s',
  parallaxStrength = 6,
}: BrandCharacterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.1 });
  const { x, y } = useMouseParallax();
  const config = CHARACTER_CONFIG[variant];

  const bubbleAlignClass =
    speechPosition === 'top-left'
      ? 'left-1 sm:-left-3 md:-left-6'
      : 'right-1 sm:-right-2 md:-right-4';

  const tailAlignClass =
    speechPosition === 'top-left' ? 'right-6' : 'left-6';

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto select-none pointer-events-none ${className}`}
    >
      {/* Subtle role-matched surrounding animated micro-accents (minimal to complement built-in PNG shapes) */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-0 pointer-events-none z-20"
      >
        {variant === 'casual' && (
          <>
            <span
              className="animate-char-accent absolute top-[18%] -left-2 w-7 h-7 rounded-full bg-[#FFC107] border-[2.5px] border-[#071C2C] flex items-center justify-center shadow-[2px_2px_0_#071C2C]"
              style={{
                animationPlayState: isInView ? 'running' : 'paused',
                animationDelay: '0.6s',
              }}
            >
              <Sparkles size={13} strokeWidth={2.6} className="text-[#071C2C]" />
            </span>
            <span
              className="animate-char-accent absolute top-[62%] -right-1 w-6 h-6 rounded-md bg-[#09B5BD] border-2 border-[#071C2C] flex items-center justify-center shadow-[2px_2px_0_#071C2C]"
              style={{
                animationPlayState: isInView ? 'running' : 'paused',
                animationDelay: '2.1s',
                animationDuration: '5.6s',
              }}
            >
              <Check size={12} strokeWidth={3.5} className="text-[#071C2C]" />
            </span>
          </>
        )}

        {variant === 'automation' && (
          <>
            <span
              className="animate-char-accent absolute top-[20%] -left-3 w-8 h-8 rounded-full bg-[#25D366] border-[2.5px] border-[#071C2C] flex items-center justify-center shadow-[2px_2px_0_#071C2C]"
              style={{
                animationPlayState: isInView ? 'running' : 'paused',
                animationDelay: '0.8s',
              }}
            >
              <MessageCircle size={14} strokeWidth={2.6} className="text-white" />
            </span>
            <span
              className="animate-beacon-pulse absolute top-[19%] -left-4 w-10 h-10 rounded-full bg-[#25D366]/45"
              style={{ animationPlayState: isInView ? 'running' : 'paused' }}
            />
            <span
              className="animate-char-accent absolute top-[64%] -left-1 px-2 py-0.5 rounded-full bg-[#FFF5E5] border-2 border-[#071C2C] text-[10px] font-display font-bold text-[#071C2C] shadow-[2px_2px_0_#071C2C] flex items-center gap-1"
              style={{
                animationPlayState: isInView ? 'running' : 'paused',
                animationDelay: '1.9s',
                animationDuration: '6s',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
              Auto
            </span>
          </>
        )}

        {variant === 'certificates' && (
          <>
            <span
              className="animate-char-accent absolute top-[17%] -left-2 w-7 h-7 rounded-full bg-[#FFC107] border-[2.5px] border-[#071C2C] flex items-center justify-center shadow-[2px_2px_0_#071C2C]"
              style={{
                animationPlayState: isInView ? 'running' : 'paused',
                animationDelay: '1.1s',
              }}
            >
              <Award size={14} strokeWidth={2.6} className="text-[#071C2C]" />
            </span>
            <span
              className="animate-char-accent absolute bottom-[34%] -right-1 w-6 h-6 rounded-full bg-[#FF3975] border-2 border-[#071C2C] flex items-center justify-center shadow-[2px_2px_0_#071C2C]"
              style={{
                animationPlayState: isInView ? 'running' : 'paused',
                animationDelay: '2.4s',
                animationDuration: '5.8s',
              }}
            >
              <Check size={12} strokeWidth={3.5} className="text-white" />
            </span>
          </>
        )}
      </div>

      {/* Optional Pop Geometry Spanish speech bubble */}
      {speechText && (
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute -top-5 sm:-top-6 ${bubbleAlignClass} z-30 max-w-[200px] sm:max-w-[215px]`}
        >
          <div
            className="relative px-3.5 py-2 rounded-2xl border-[2.5px] border-[#071C2C] text-[#071C2C] font-display font-bold text-xs sm:text-[13px] leading-snug"
            style={{
              backgroundColor: config.bubbleBg,
              boxShadow: `4px 4px 0 ${config.bubbleShadow}`,
            }}
          >
            {speechText}
            <span
              aria-hidden="true"
              className={`absolute -bottom-2 ${tailAlignClass} w-3.5 h-3.5 rotate-45 border-r-[2.5px] border-b-[2.5px] border-[#071C2C]`}
              style={{ backgroundColor: config.bubbleBg }}
            />
          </div>
        </motion.div>
      )}

      {/* Grounded full-body character with scroll entrance, viewport-paused ambient float & subtle desktop cursor parallax */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <div
          style={{
            transform: `translate3d(${x * parallaxStrength}px, ${y * (parallaxStrength * 0.45)}px, 0)`,
            transition: 'transform 260ms ease-out',
          }}
        >
          <div
            className="animate-char-float aspect-[1122/1402] w-full"
            style={{
              animationDuration: ambientDuration,
              animationDelay: ambientDelay,
              animationPlayState: isInView ? 'running' : 'paused',
            }}
          >
            <img
              src={config.src}
              alt={config.alt}
              width={1122}
              height={1402}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="w-full h-full object-contain block pointer-events-none select-none"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Check, MessageCircle, Sparkles, Award } from 'lucide-react';
import { POP_ASSETS } from './PopAssets';
import { useMouseParallax } from '../../hooks/useMouseParallax';

export type CharacterVariant = 'casual' | 'automation' | 'certificates';

interface BrandCharacterProps {
  variant: CharacterVariant;
  speechText?: string;
  /** Applied to the trimmed artwork viewport box (e.g. "h-[430px] lg:h-[620px]") */
  heightClassName?: string;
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
    /** Exact safe crop collapsing pure transparent L/R margins (keeping ~27-29px safety buffer) */
    aspectRatio: string;
    innerWidthPercent: string;
    innerLeftPercent: string;
  }
> = {
  // Original 1122x1402 -> artwork bbox x=[202,891]; safe crop x=[175,920] (745x1402)
  casual: {
    src: POP_ASSETS.lingoCasual,
    alt: 'Consultora digital de Lingo Code presentando las soluciones para academias',
    bubbleBg: '#FFF5E5',
    bubbleShadow: '#FFC107',
    aspectRatio: '745 / 1402',
    innerWidthPercent: '150.6%',
    innerLeftPercent: '-23.49%',
  },
  // Original 1122x1402 -> artwork bbox x=[205,912]; safe crop x=[178,940] (762x1402)
  automation: {
    src: POP_ASSETS.lingoAutomation,
    alt: 'Especialista en automatización de Lingo Code mostrando WhatsApp y crecimiento',
    bubbleBg: '#FFF5E5',
    bubbleShadow: '#09B5BD',
    aspectRatio: '762 / 1402',
    innerWidthPercent: '147.24%',
    innerLeftPercent: '-23.36%',
  },
  // Original 1122x1402 -> artwork bbox x=[163,950]; safe crop x=[135,978] (843x1402)
  certificates: {
    src: POP_ASSETS.lingoCertificates,
    alt: 'Especialista académica de Lingo Code sosteniendo un diploma certificado',
    bubbleBg: '#FFF5E5',
    bubbleShadow: '#FF3975',
    aspectRatio: '843 / 1402',
    innerWidthPercent: '133.1%',
    innerLeftPercent: '-16.01%',
  },
};

export function BrandCharacter({
  variant,
  speechText,
  heightClassName = 'h-[400px] sm:h-[440px] lg:h-[520px]',
  className = '',
  speechPosition = 'top-right',
  ambientDuration = '8s',
  ambientDelay = '0s',
  parallaxStrength = 6,
}: BrandCharacterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 'some' });
  const prefersReducedMotion = useReducedMotion();
  const { x, y } = useMouseParallax();
  const config = CHARACTER_CONFIG[variant];

  const isFirstRender = useRef(true);
  const prevSpeech = useRef(speechText);
  const [reactionPulse, setReactionPulse] = useState(0);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      prevSpeech.current = speechText;
      return;
    }
    if (speechText && speechText !== prevSpeech.current) {
      prevSpeech.current = speechText;
      setReactionPulse((n) => n + 1);
    }
  }, [speechText]);

  const bubbleAlignClass =
    speechPosition === 'top-left'
      ? 'left-0 lg:-left-2'
      : 'right-0 lg:-right-6';

  const tailAlignClass =
    speechPosition === 'top-left' ? 'left-12 sm:left-16' : 'right-12 sm:right-16';

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex flex-col items-center select-none pointer-events-none ${className}`}
    >
      {/* Larger, high-contrast Pop Geometry comic-book speech bubble (always visible at mount) */}
      {speechText && (
        <div
          className={`relative z-30 mb-3 self-center ${bubbleAlignClass} w-max max-w-[265px] sm:max-w-[300px] lg:max-w-[315px]`}
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={speechText}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.25, scale: 0.92, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -3 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border-[3px] border-[#071C2C] text-[#071C2C] font-display font-extrabold text-sm sm:text-[15px] lg:text-[16px] leading-snug tracking-[-0.01em] text-center"
              style={{
                backgroundColor: config.bubbleBg,
                boxShadow: `6px 6px 0 ${config.bubbleShadow}`,
              }}
            >
              <span>{speechText}</span>
              <span
                aria-hidden="true"
                className={`absolute -bottom-[10px] ${tailAlignClass} w-4 h-4 rotate-45 border-r-[3px] border-b-[3px] border-[#071C2C]`}
                style={{ backgroundColor: config.bubbleBg }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Character visual frame with trimmed transparent L/R margins so rendered art reaches full target height */}
      <div className="relative">
        {/* Subtle role-matched surrounding animated micro-accents */}
        <div aria-hidden="true" className="hidden sm:block absolute inset-0 pointer-events-none z-20">
          {variant === 'casual' && (
            <>
              <motion.span
                key={`casual-sparkle-${reactionPulse}`}
                animate={
                  reactionPulse > 0 && !prefersReducedMotion
                    ? { scale: [1, 1.32, 1], rotate: [0, 16, 0] }
                    : undefined
                }
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="animate-char-accent absolute top-[18%] -left-5 w-9 h-9 rounded-full bg-[#FFC107] border-[2.5px] border-[#071C2C] flex items-center justify-center shadow-[3px_3px_0_#071C2C]"
                style={{
                  animationPlayState: isInView ? 'running' : 'paused',
                  animationDelay: '0.6s',
                }}
              >
                <Sparkles size={15} strokeWidth={2.7} className="text-[#071C2C]" />
              </motion.span>
              <motion.span
                key={`casual-check-${reactionPulse}`}
                animate={
                  reactionPulse > 0 && !prefersReducedMotion ? { scale: [1, 1.24, 1] } : undefined
                }
                transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="animate-char-accent absolute top-[58%] -right-3 w-8 h-8 rounded-md bg-[#09B5BD] border-[2.5px] border-[#071C2C] flex items-center justify-center shadow-[2px_2px_0_#071C2C]"
                style={{
                  animationPlayState: isInView ? 'running' : 'paused',
                  animationDelay: '2.1s',
                  animationDuration: '5.6s',
                }}
              >
                <Check size={14} strokeWidth={3.5} className="text-[#071C2C]" />
              </motion.span>
            </>
          )}

          {variant === 'automation' && (
            <>
              <motion.span
                key={`auto-msg-${reactionPulse}`}
                animate={
                  reactionPulse > 0 && !prefersReducedMotion
                    ? { scale: [1, 1.3, 1], rotate: [0, -12, 0] }
                    : undefined
                }
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="animate-char-accent absolute top-[18%] -left-6 w-10 h-10 rounded-full bg-[#25D366] border-[2.5px] border-[#071C2C] flex items-center justify-center shadow-[3px_3px_0_#071C2C]"
                style={{
                  animationPlayState: isInView ? 'running' : 'paused',
                  animationDelay: '0.8s',
                }}
              >
                <MessageCircle size={17} strokeWidth={2.7} className="text-white" />
              </motion.span>
              <span
                className="animate-beacon-pulse absolute top-[16.5%] -left-7 w-12 h-12 rounded-full bg-[#25D366]/45"
                style={{ animationPlayState: isInView ? 'running' : 'paused' }}
              />
              <span
                className="animate-char-accent absolute top-[62%] -left-4 px-2.5 py-0.5 rounded-full bg-[#FFF5E5] border-[2.5px] border-[#071C2C] text-[11px] font-display font-extrabold text-[#071C2C] shadow-[2px_2px_0_#071C2C] flex items-center gap-1"
                style={{
                  animationPlayState: isInView ? 'running' : 'paused',
                  animationDelay: '1.9s',
                  animationDuration: '6s',
                }}
              >
                <span className="w-2 h-2 rounded-full bg-[#25D366]" />
                Auto
              </span>
            </>
          )}

          {variant === 'certificates' && (
            <>
              <motion.span
                key={`cert-award-${reactionPulse}`}
                animate={
                  reactionPulse > 0 && !prefersReducedMotion
                    ? { scale: [1, 1.32, 1], rotate: [0, 14, 0] }
                    : undefined
                }
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="animate-char-accent absolute top-[15%] -left-5 w-9 h-9 rounded-full bg-[#FFC107] border-[2.5px] border-[#071C2C] flex items-center justify-center shadow-[3px_3px_0_#071C2C]"
                style={{
                  animationPlayState: isInView ? 'running' : 'paused',
                  animationDelay: '1.1s',
                }}
              >
                <Award size={16} strokeWidth={2.7} className="text-[#071C2C]" />
              </motion.span>
              <motion.span
                key={`cert-check-${reactionPulse}`}
                animate={
                  reactionPulse > 0 && !prefersReducedMotion ? { scale: [1, 1.24, 1] } : undefined
                }
                transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="animate-char-accent absolute bottom-[34%] -right-3 w-8 h-8 rounded-full bg-[#FF3975] border-[2.5px] border-[#071C2C] flex items-center justify-center shadow-[2px_2px_0_#071C2C]"
                style={{
                  animationPlayState: isInView ? 'running' : 'paused',
                  animationDelay: '2.4s',
                  animationDuration: '5.8s',
                }}
              >
                <Check size={14} strokeWidth={3.5} className="text-white" />
              </motion.span>
            </>
          )}
        </div>

        {/* Progressive-enhancement character wrapper: always opacity 1 */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 1, y: 18, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <motion.div
            key={reactionPulse}
            animate={
              reactionPulse > 0 && !prefersReducedMotion ? { scale: [1, 1.015, 1] } : { scale: 1 }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'center bottom' }}
          >
            <div
              style={{
                transform: `translate3d(${x * parallaxStrength}px, ${y * (parallaxStrength * 0.45)}px, 0)`,
                transition: 'transform 260ms ease-out',
              }}
            >
              <div
                className={`animate-char-float relative overflow-hidden ${heightClassName}`}
                style={{
                  aspectRatio: config.aspectRatio,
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
                  style={{
                    width: config.innerWidthPercent,
                    left: config.innerLeftPercent,
                  }}
                  className="absolute top-0 h-full max-w-none object-contain block pointer-events-none select-none"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

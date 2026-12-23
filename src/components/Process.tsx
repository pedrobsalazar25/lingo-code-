import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { MousePointerClick, FolderKanban, Bot, GraduationCap } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { CitySkylineCluster } from './illustrations/Landmarks';
import { GeoCircle } from './illustrations/PopPrimitives';
import { POP_ASSETS, DriftingCloud, FlyingBird } from './illustrations/PopAssets';
import { useMouseParallax } from '../hooks/useMouseParallax';

interface StepItem {
  num: string;
  title: string;
  desc: string;
  color: string;
  icon: React.ReactNode;
}

function ProcessStepCircle({
  step,
  index,
  scrollYProgress,
}: {
  key?: React.Key;
  step: StepItem;
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  const start = index * 0.2;
  const peak = start + 0.14;
  const end = Math.min(peak + 0.18, 1);

  const scale = useTransform(scrollYProgress, [start, peak, end], [0.92, 1.12, 1.0]);
  const glowOpacity = useTransform(scrollYProgress, [start, peak, end], [0, 0.45, 0.1]);

  return (
    <div className="flex flex-col items-center text-center group">
      <div className="relative mb-6">
        <motion.div
          aria-hidden="true"
          style={{ scale, opacity: glowOpacity, backgroundColor: step.color }}
          className="absolute -inset-3 rounded-full pointer-events-none"
        />
        <motion.div
          style={{ scale, backgroundColor: step.color }}
          className="relative w-28 h-28 md:w-32 md:h-32 rounded-full border-[4px] border-[#071C2C] flex flex-col items-center justify-center shadow-[7px_7px_0_#071C2C] group-hover:-translate-y-1.5 transition-transform duration-200 text-[#071C2C]"
        >
          <span className="font-display font-extrabold text-3xl md:text-[2.1rem] leading-none tabular-nums">
            {step.num}
          </span>
          <span className="mt-1.5 opacity-95">{step.icon}</span>
        </motion.div>
      </div>
      <h3 className="font-display font-extrabold text-xl md:text-2xl mb-2.5 text-[#FFF5E5]">
        {step.title}
      </h3>
      <p className="text-[#FFF5E5]/95 text-sm md:text-[15px] leading-relaxed max-w-[230px] font-medium">
        {step.desc}
      </p>
    </div>
  );
}

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const { x, y } = useMouseParallax();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 0.92], [0, 1]);
  const parisParallaxY = useTransform(scrollYProgress, [0, 1], [34, -18]);

  const steps: StepItem[] = [
    {
      num: '01',
      title: 'Captamos',
      desc: 'Capturamos interesados desde tu web, WhatsApp o formularios.',
      color: '#09B5BD',
      icon: <MousePointerClick size={24} strokeWidth={2.5} />,
    },
    {
      num: '02',
      title: 'Organizamos',
      desc: 'Organizamos cada lead dentro de un pipeline visual claro.',
      color: '#FFC107',
      icon: <FolderKanban size={24} strokeWidth={2.5} />,
    },
    {
      num: '03',
      title: 'Automatizamos',
      desc: 'Automatizamos seguimiento, recordatorios y respuestas inmediatas.',
      color: '#FF3975',
      icon: <Bot size={24} strokeWidth={2.5} />,
    },
    {
      num: '04',
      title: 'Inscribimos',
      desc: 'Ayudamos a convertir más consultas en alumnos inscritos reales.',
      color: '#FF5500',
      icon: <GraduationCap size={24} strokeWidth={2.5} />,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="proceso"
      className="pt-20 md:pt-28 pb-16 md:pb-64 lg:pb-72 bg-[#007D8C] text-[#FFF5E5] overflow-hidden relative"
    >
      {/* Background travel-poster layers & overlapping translucent circles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#071C2C]" />
        <GeoCircle
          color="#FFC107"
          animation="sun-rise"
          className="hidden md:block absolute bottom-12 left-10 w-56 h-56"
          opacity={0.95}
        />
        <div className="hidden lg:block absolute top-14 left-[28%] w-40 h-40 rounded-full bg-[#09B5BD]/45 mix-blend-screen animate-breathe" />
        <GeoCircle
          color="#071C2C"
          animation="breathe"
          className="hidden md:block absolute -top-24 right-[16%] w-64 h-64"
          opacity={0.22}
        />
        {/* Semicircle bridge transitioning into Benefits */}
        <div className="hidden md:block absolute bottom-0 right-[24%] w-48 h-24 rounded-t-full bg-[#FFF5E5]/20 animate-semi-rock" />
      </div>

      {/* Independent clouds & curved-path birds */}
      <DriftingCloud
        size="small"
        className="hidden md:block absolute top-14 left-[20%] w-28 z-0"
        duration="25s"
        delay="1.5s"
      />
      <DriftingCloud
        size="large"
        className="hidden lg:block absolute bottom-20 right-[24%] w-44 z-0 opacity-85"
        reverse
        duration="28s"
      />
      <FlyingBird
        color="pink"
        direction="ltr"
        duration="21s"
        className="hidden md:block absolute top-20 left-0 w-10 z-0"
      />
      <FlyingBird
        color="orange"
        direction="rtl"
        duration="23s"
        delay="7s"
        className="hidden lg:block absolute top-12 right-0 w-11 z-0"
      />

      {/* Right city accent */}
      <div aria-hidden="true" className="hidden xl:block absolute right-0 bottom-0 w-56 z-0 opacity-95">
        <CitySkylineCluster flip palette={['#071C2C', '#09B5BD', '#FFC107', '#FF3975', '#FF5500']} />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,3.9vw,3.3rem)] leading-[1.06] tracking-[-0.028em] text-[#FFF5E5] mb-4">
              Cómo funciona el sistema
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-[#FFF5E5] text-base md:text-lg font-medium">
              Un flujo de trabajo diseñado para que no se escape ninguna oportunidad.
            </p>
          </FadeIn>
        </div>

        <div className="relative">
          {/* Desktop connecting line centered through the enlarged step circles */}
          <div className="hidden md:block absolute top-16 left-[12%] right-[12%] h-2.5 rounded-full bg-[#071C2C]/45 z-0 overflow-hidden">
            <motion.div
              className="h-full w-full bg-[#FFF5E5] origin-left rounded-full"
              style={{ scaleX: lineScale }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 relative z-10">
            {steps.map((step, index) => (
              <ProcessStepCircle
                key={step.num}
                step={step}
                index={index}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Prominent Enlarged Paris Skyline PNG (Eiffel Tower + Sacré-Cœur) */}
      <motion.div
        style={{ y: parisParallaxY }}
        aria-hidden="true"
        className="mt-10 md:mt-0 md:absolute bottom-0 left-0 md:left-4 w-[340px] sm:w-[460px] lg:w-[560px] xl:w-[620px] z-10 pointer-events-none mx-auto md:mx-0"
      >
        <div
          style={{
            transform: `translate3d(${x * -7}px, ${y * -3}px, 0)`,
            transition: 'transform 250ms ease-out',
          }}
        >
          <img
            src={POP_ASSETS.parisSkyline}
            alt="Ilustración geométrica de París con la Torre Eiffel y Sacré-Cœur"
            loading="lazy"
            draggable={false}
            className="w-full h-auto block select-none"
          />
        </div>
      </motion.div>
    </section>
  );
}

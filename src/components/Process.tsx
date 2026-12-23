import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MousePointerClick, FolderKanban, Bot, GraduationCap } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { CitySkylineCluster } from './illustrations/Landmarks';
import { GeoCircle } from './illustrations/PopPrimitives';
import { POP_ASSETS, DriftingCloud, FlyingBird } from './illustrations/PopAssets';
import { useMouseParallax } from '../hooks/useMouseParallax';

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const { x, y } = useMouseParallax();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const steps = [
    {
      num: '01',
      title: 'Captamos',
      desc: 'Capturamos interesados desde tu web, WhatsApp o formularios.',
      color: '#09B5BD',
      icon: <MousePointerClick size={22} strokeWidth={2.5} />,
    },
    {
      num: '02',
      title: 'Organizamos',
      desc: 'Organizamos cada lead dentro de un pipeline visual claro.',
      color: '#FFC107',
      icon: <FolderKanban size={22} strokeWidth={2.5} />,
    },
    {
      num: '03',
      title: 'Automatizamos',
      desc: 'Automatizamos seguimiento, recordatorios y respuestas inmediatas.',
      color: '#FF3975',
      icon: <Bot size={22} strokeWidth={2.5} />,
    },
    {
      num: '04',
      title: 'Inscribimos',
      desc: 'Ayudamos a convertir más consultas en alumnos inscritos reales.',
      color: '#FF5500',
      icon: <GraduationCap size={22} strokeWidth={2.5} />,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="proceso"
      className="py-20 md:pt-28 md:pb-48 bg-[#007D8C] text-[#FFF5E5] overflow-hidden relative border-b-[3px] border-[#071C2C]"
    >
      {/* Background travel-poster layers */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#071C2C]" />
        <GeoCircle
          color="#FFC107"
          animation="sun-rise"
          className="hidden md:block absolute bottom-12 left-8 w-44 h-44"
          opacity={0.95}
        />
        <GeoCircle
          color="#071C2C"
          animation="breathe"
          className="hidden md:block absolute -top-24 right-[18%] w-56 h-56"
          opacity={0.22}
        />
      </div>

      {/* Independent clouds & flying birds */}
      <DriftingCloud
        size="small"
        className="hidden md:block absolute top-14 left-[20%] w-28 z-0"
        duration="25s"
        delay="1.5s"
      />
      <DriftingCloud
        size="large"
        className="hidden lg:block absolute bottom-20 right-[26%] w-36 z-0 opacity-85"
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
      <div aria-hidden="true" className="hidden xl:block absolute right-0 bottom-0 w-52 z-0 opacity-95">
        <CitySkylineCluster flip palette={['#071C2C', '#09B5BD', '#FFC107', '#FF3975', '#FF5500']} />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.025em] text-[#FFF5E5] mb-4">
              Cómo funciona el sistema
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-[#FFF5E5]/90 text-base md:text-lg font-medium">
              Un flujo de trabajo diseñado para que no se escape ninguna oportunidad.
            </p>
          </FadeIn>
        </div>

        <div className="relative">
          {/* Desktop connecting line that draws itself as you scroll */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-2 rounded-full bg-[#071C2C]/40 z-0 overflow-hidden">
            <motion.div
              className="h-full w-full bg-[#FFF5E5] origin-left rounded-full"
              style={{ scaleX: lineScale }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <FadeIn key={step.num} delay={0.1 * index} direction="up" className="group">
                <div className="flex flex-col items-center text-center">
                  <div
                    className="w-24 h-24 rounded-full border-[3.5px] border-[#071C2C] flex flex-col items-center justify-center mb-5 shadow-[6px_6px_0_#071C2C] group-hover:-translate-y-1.5 group-hover:scale-105 transition-all duration-200 text-[#071C2C]"
                    style={{ backgroundColor: step.color }}
                  >
                    <span className="font-display font-extrabold text-2xl leading-none tabular-nums">
                      {step.num}
                    </span>
                    <span className="mt-1 opacity-90">{step.icon}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl mb-2 text-[#FFF5E5]">
                    {step.title}
                  </h3>
                  <p className="text-[#FFF5E5]/85 text-sm leading-relaxed max-w-[220px] font-medium">
                    {step.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Paris Skyline Transparent PNG (Eiffel Tower + Sacré-Cœur) anchored bottom left */}
      <div
        aria-hidden="true"
        className="mt-10 md:mt-0 md:absolute bottom-0 left-0 md:left-4 w-[310px] sm:w-[390px] lg:w-[440px] z-10 pointer-events-none mx-auto md:mx-0"
        style={{
          transform: `translate3d(${x * -6}px, ${y * -3}px, 0)`,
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
    </section>
  );
}

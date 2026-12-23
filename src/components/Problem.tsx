import React from 'react';
import { MousePointerClick, Zap, TimerReset } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { GeoCircle } from './illustrations/PopPrimitives';
import { POP_ASSETS, DriftingCloud, FlyingBird } from './illustrations/PopAssets';
import { useMouseParallax } from '../hooks/useMouseParallax';

export function Problem() {
  const { x, y } = useMouseParallax();

  const cards = [
    {
      icon: <MousePointerClick className="text-[#FF5500]" size={34} strokeWidth={2.4} />,
      iconBg: '#FFE9D6',
      shadowClass: 'shadow-[9px_9px_0_#09B5BD] hover:shadow-[13px_13px_0_#09B5BD]',
      title: 'Captura interesados desde tu web',
      description:
        'Convertimos tus visitas en leads reales mediante landing pages optimizadas y formularios estratégicos.',
    },
    {
      icon: <Zap className="text-[#071C2C]" size={34} strokeWidth={2.4} />,
      iconBg: '#FFC107',
      shadowClass: 'shadow-[9px_9px_0_#FFC107] hover:shadow-[13px_13px_0_#FFC107]',
      title: 'Responde y organiza consultas más rápido',
      description:
        'Centraliza WhatsApp, redes y correos en un solo lugar. No dejes a ningún alumno esperando una respuesta.',
    },
    {
      icon: <TimerReset className="text-[#071C2C]" size={34} strokeWidth={2.4} />,
      iconBg: '#A8D8CC',
      shadowClass: 'shadow-[9px_9px_0_#FF3975] hover:shadow-[13px_13px_0_#FF3975]',
      title: 'Automatiza seguimiento y recordatorios',
      description:
        'Envía mensajes en automático para clases de prueba o inscripciones pendientes. Trabaja menos, inscribe más.',
    },
  ];

  return (
    <section className="py-20 md:pt-28 md:pb-36 lg:pb-40 relative overflow-hidden bg-[#FFF5E5] border-b-[3px] border-[#071C2C]">
      {/* Top geometric color strip echoing travel poster framing */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-5 flex pointer-events-none">
        <div className="w-[22%] bg-[#FF5500]" />
        <div className="w-[18%] bg-[#FFC107]" />
        <div className="w-[34%] bg-[#09B5BD]" />
        <div className="w-[26%] bg-[#071C2C]" />
      </div>

      {/* Geometric sun, sky blocks & animated circles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hidden lg:block absolute top-0 right-0 w-72 h-72 bg-[#09B5BD] rounded-bl-[140px]" />
        <GeoCircle
          color="#FFC107"
          animation="sun-rise"
          className="hidden md:block absolute top-16 -left-16 w-48 h-48"
        />
        <GeoCircle
          color="#FF3975"
          animation="orbit"
          className="hidden md:block absolute bottom-20 right-16 w-12 h-12"
          opacity={0.85}
        />
      </div>

      {/* Independently animated clouds & birds */}
      <DriftingCloud
        size="small"
        className="hidden md:block absolute top-14 right-10 w-28 z-0"
        duration="25s"
      />
      <DriftingCloud
        size="large"
        className="hidden lg:block absolute bottom-0 right-[28%] w-40 z-0 opacity-90"
        duration="29s"
        reverse
      />
      <FlyingBird
        color="teal"
        direction="rtl"
        duration="22s"
        className="hidden lg:block absolute top-24 right-10 w-12 z-0"
      />
      <FlyingBird
        color="orange"
        direction="ltr"
        duration="24s"
        delay="6s"
        className="hidden md:block absolute top-36 left-0 w-10 z-0"
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-16">
          <FadeIn>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.025em] text-[#071C2C] mb-5">
              Tu academia no necesita solo una página web.{' '}
              <span className="text-[#FF5500]">Necesita un sistema.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-base md:text-lg text-[#071C2C]/80 leading-relaxed font-medium">
              Muchas academias reciben consultas por WhatsApp, formularios o redes sociales, pero pierden oportunidades porque no responden rápido, no hacen seguimiento o no tienen un proceso claro.{' '}
              <strong className="text-[#071C2C] font-bold">
                Lingo Code conecta tu sitio web, WhatsApp, formularios y automatizaciones
              </strong>{' '}
              para ayudarte a convertir más interesados en alumnos inscritos.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-7 lg:gap-8 relative z-20">
          {cards.map((card, index) => (
            <FadeIn key={card.title} delay={0.2 + index * 0.1} direction="up" className="h-full">
              <div
                className={`group h-full bg-white rounded-3xl p-7 md:p-8 border-[3px] border-[#071C2C] ${card.shadowClass} hover:-translate-x-1 hover:-translate-y-1.5 transition-all duration-200 flex flex-col`}
              >
                <div
                  className="w-16 h-16 rounded-2xl border-[2.5px] border-[#071C2C] flex items-center justify-center mb-6 group-hover:-rotate-6 group-hover:scale-105 transition-transform duration-200"
                  style={{ backgroundColor: card.iconBg }}
                >
                  {card.icon}
                </div>
                <h3 className="font-display font-extrabold text-xl md:text-[1.35rem] leading-snug text-[#071C2C] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#071C2C]/75 text-[15px] leading-relaxed font-medium">
                  {card.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Custom New York Skyline Transparent PNG anchored cleanly on bottom left */}
      <div
        aria-hidden="true"
        className="mt-10 md:mt-0 md:absolute bottom-0 left-0 md:left-4 w-[280px] sm:w-[340px] lg:w-[390px] xl:w-[440px] z-10 pointer-events-none mx-auto md:mx-0"
        style={{
          transform: `translate3d(${x * -6}px, ${y * -3}px, 0)`,
          transition: 'transform 250ms ease-out',
        }}
      >
        <img
          src={POP_ASSETS.newYorkSkyline}
          alt="Ilustración geométrica de Nueva York con la Estatua de la Libertad y rascacielos"
          loading="lazy"
          draggable={false}
          className="w-full h-auto block select-none"
        />
      </div>
    </section>
  );
}

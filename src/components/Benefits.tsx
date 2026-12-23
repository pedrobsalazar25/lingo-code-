import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { GrowthChartCity } from './illustrations/GrowthChartCity';
import { GeoCircle } from './illustrations/PopPrimitives';
import { DriftingCloud, FlyingBird } from './illustrations/PopAssets';
import { BrandCharacter } from './illustrations/BrandCharacter';

export function Benefits() {
  const [activeBenefit, setActiveBenefit] = useState<string | null>(null);
  const DEFAULT_SPEECH = 'Menos tareas. Más tiempo para enseñar.';

  const benefits = [
    { label: 'Más interesados organizados', message: 'Organiza tus procesos y ahorra tiempo.' },
    { label: 'Respuesta más rápida', message: 'Automatiza tus consultas por WhatsApp.' },
    { label: 'Menos leads perdidos', message: 'Organiza tus procesos y ahorra tiempo.' },
    { label: 'Mejor seguimiento', message: 'Automatiza tus consultas por WhatsApp.' },
    { label: 'Más clases de prueba agendadas', message: 'Automatiza tus consultas por WhatsApp.' },
    { label: 'Más alumnos inscritos', message: 'Haz crecer tu academia con orden.' },
    { label: 'Mejor experiencia para el estudiante', message: 'Haz crecer tu academia con orden.' },
  ];

  const speechText =
    benefits.find((b) => b.label === activeBenefit)?.message ?? DEFAULT_SPEECH;

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-[#FFF5E5]">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <GeoCircle
          color="#A8D8CC"
          animation="breathe"
          className="hidden md:block absolute -top-16 -left-16 w-52 h-52"
          opacity={0.75}
        />
        <GeoCircle
          color="#FF3975"
          animation="float"
          delay="2s"
          className="hidden lg:block absolute bottom-14 left-[44%] w-12 h-12"
          opacity={0.85}
        />
        {/* Open geometric transition bar connecting cleanly into orange CTA */}
        <div className="hidden md:block absolute -bottom-10 right-[18%] w-44 h-20 rounded-t-full bg-[#FF5500]" />
      </div>

      <DriftingCloud
        size="small"
        reverse
        className="hidden md:block absolute top-10 right-16 w-28 z-0"
        duration="26s"
      />
      <FlyingBird
        color="teal"
        direction="ltr"
        duration="23s"
        className="hidden lg:block absolute top-16 left-[12%] w-10 z-0"
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Top row: Benefits copy & 7 organized benefit tiles */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12 md:mb-14">
          <div className="lg:col-span-6">
            <FadeIn>
              <h2 className="font-display font-extrabold text-[clamp(2.05rem,3.8vw,3.15rem)] leading-[1.06] tracking-[-0.026em] text-[#071C2C] mb-5">
                Diseñado para academias que quieren{' '}
                <span className="text-[#FF5500]">crecer con orden</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="text-base md:text-lg text-[#071C2C]/85 leading-relaxed font-medium max-w-xl">
                El desorden cuesta matrículas. Implementa un sistema que te permita escalar tus alumnos sin aumentar tus horas de trabajo administrativo.
              </p>
            </FadeIn>
          </div>

          <div
            className="lg:col-span-6"
            onMouseLeave={() => setActiveBenefit(null)}
          >
            <div className="grid sm:grid-cols-2 gap-3.5">
              {benefits.map((benefit, index) => {
                const isActive = activeBenefit === benefit.label;
                return (
                  <FadeIn key={benefit.label} delay={0.12 + index * 0.04} direction="up">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveBenefit(benefit.label)}
                      onFocus={() => setActiveBenefit(benefit.label)}
                      onClick={() => setActiveBenefit(benefit.label)}
                      className={`w-full text-left flex items-center gap-3 p-3 rounded-xl bg-white border-[2.5px] border-[#071C2C] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#09B5BD] ${
                        isActive
                          ? '-translate-y-0.5 shadow-[6px_6px_0_#09B5BD]'
                          : 'shadow-[4px_4px_0_#071C2C] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#09B5BD]'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-md bg-[#FF5500] border-2 border-[#071C2C] flex items-center justify-center shrink-0 text-white">
                        <Check size={14} strokeWidth={3.5} />
                      </span>
                      <span className="font-display font-bold text-sm text-[#071C2C] leading-snug">
                        {benefit.label}
                      </span>
                    </button>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom storytelling row: automation specialist at ~90-100% of growth chart height */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-4 items-end">
          <div className="lg:col-span-4 flex justify-center lg:justify-center">
            <BrandCharacter
              variant="automation"
              speechText={speechText}
              speechPosition="top-right"
              ambientDuration="7.4s"
              ambientDelay="0.7s"
              parallaxStrength={6}
              heightClassName="h-[400px] sm:h-[445px] lg:h-[450px] xl:h-[485px]"
            />
          </div>

          <div className="lg:col-span-8 lg:pb-2">
            <FadeIn delay={0.18} direction="left">
              <GrowthChartCity />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

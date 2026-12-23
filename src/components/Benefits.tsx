import React from 'react';
import { Check } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { GrowthChartCity } from './illustrations/GrowthChartCity';
import { GeoCircle } from './illustrations/PopPrimitives';
import { DriftingCloud, FlyingBird } from './illustrations/PopAssets';
import { BrandCharacter } from './illustrations/BrandCharacter';

export function Benefits() {
  const benefits = [
    'Más interesados organizados',
    'Respuesta más rápida',
    'Menos leads perdidos',
    'Mejor seguimiento',
    'Más clases de prueba agendadas',
    'Más alumnos inscritos',
    'Mejor experiencia para el estudiante',
  ];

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

          <div className="lg:col-span-6">
            <div className="grid sm:grid-cols-2 gap-3.5">
              {benefits.map((benefit, index) => (
                <FadeIn key={benefit} delay={0.12 + index * 0.04} direction="up">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white border-[2.5px] border-[#071C2C] shadow-[4px_4px_0_#071C2C] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#FFC107] transition-all duration-200">
                    <span className="w-6 h-6 rounded-md bg-[#FF5500] border-2 border-[#071C2C] flex items-center justify-center shrink-0 text-white">
                      <Check size={14} strokeWidth={3.5} />
                    </span>
                    <span className="font-display font-bold text-sm text-[#071C2C] leading-snug">
                      {benefit}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom storytelling row: automation specialist connected to the animated growth chart */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-start">
            <BrandCharacter
              variant="automation"
              speechText="Menos tareas. Más tiempo para enseñar."
              speechPosition="top-right"
              ambientDuration="7.4s"
              ambientDelay="0.7s"
              parallaxStrength={6}
              className="w-[245px] sm:w-[280px] lg:w-full max-w-[340px] pt-7"
            />
          </div>

          <div className="lg:col-span-7 xl:col-span-8">
            <FadeIn delay={0.22} direction="left">
              <div className="lg:pl-2">
                <GrowthChartCity />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Check } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { GrowthChartCity } from './illustrations/GrowthChartCity';
import { GeoCircle } from './illustrations/PopPrimitives';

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
    <section className="py-20 md:py-28 relative overflow-hidden bg-[#FFF5E5] border-b-[3px] border-[#071C2C]">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <GeoCircle
          color="#A8D8CC"
          animation="breathe"
          className="hidden md:block absolute -top-16 -left-16 w-48 h-48"
          opacity={0.7}
        />
        <GeoCircle
          color="#FF3975"
          animation="float"
          delay="2s"
          className="hidden lg:block absolute bottom-12 left-[46%] w-10 h-10"
          opacity={0.85}
        />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Benefits Copy */}
          <div className="lg:col-span-6">
            <FadeIn>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.025em] text-[#071C2C] mb-5">
                Diseñado para academias que quieren{' '}
                <span className="text-[#FF5500]">crecer con orden</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="text-base md:text-lg text-[#071C2C]/80 mb-8 leading-relaxed font-medium">
                El desorden cuesta matrículas. Implementa un sistema que te permita escalar tus alumnos sin aumentar tus horas de trabajo administrativo.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {benefits.map((benefit, index) => (
                <FadeIn key={benefit} delay={0.15 + index * 0.05} direction="up">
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

          {/* Right: Illustrated Growth Chart Cityscape */}
          <div className="lg:col-span-6">
            <FadeIn delay={0.25} direction="left">
              <GrowthChartCity />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

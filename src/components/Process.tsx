import React from 'react';
import { FadeIn } from './ui/FadeIn';

export function Process() {
  const steps = [
    {
      num: "01",
      title: "Captamos",
      desc: "Capturamos interesados desde tu web, WhatsApp o formularios."
    },
    {
      num: "02",
      title: "Organizamos",
      desc: "Organizamos cada lead dentro de un pipeline visual claro."
    },
    {
      num: "03",
      title: "Automatizamos",
      desc: "Automatizamos seguimiento, recordatorios y respuestas inmediatas."
    },
    {
      num: "04",
      title: "Inscribimos",
      desc: "Ayudamos a convertir más consultas en alumnos inscritos reales."
    }
  ];

  return (
    <section id="proceso" className="py-24 bg-brand-darkblue/90 backdrop-blur-2xl text-white overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-brand-orange/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Cómo funciona el sistema
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-blue-100/80 text-lg">
              Un flujo de trabajo diseñado para que no se escape ninguna oportunidad.
            </p>
          </FadeIn>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-brand-lightblue/50 to-transparent z-0"></div>
          
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <FadeIn key={index} delay={0.1 * index} direction="up" className="relative group">
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-blue-900 border-4 border-brand-darkblue flex items-center justify-center mb-6 shadow-xl group-hover:bg-brand-orange transition-colors duration-500 relative">
                    <span className="font-display font-bold text-3xl text-white">
                      {step.num}
                    </span>
                    {/* Pulsing ring */}
                    <div className="absolute inset-0 rounded-full border border-brand-lightblue/30 animate-[ping_3s_ease-in-out_infinite]"></div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {step.title}
                  </h3>
                  <p className="text-blue-100/70 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

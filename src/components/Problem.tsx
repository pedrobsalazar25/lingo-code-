import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { MousePointerClick, Zap, TimerReset } from 'lucide-react';

export function Problem() {
  const cards = [
    {
      icon: <MousePointerClick className="text-brand-orange" size={32} />,
      title: "Captura interesados desde tu web",
      description: "Convertimos tus visitas en leads reales mediante landing pages optimizadas y formularios estratégicos."
    },
    {
      icon: <Zap className="text-brand-lightblue" size={32} />,
      title: "Responde y organiza consultas más rápido",
      description: "Centraliza WhatsApp, redes y correos en un solo lugar. No dejes a ningún alumno esperando una respuesta."
    },
    {
      icon: <TimerReset className="text-brand-darkblue" size={32} />,
      title: "Automatiza seguimiento y recordatorios",
      description: "Envía mensajes en automático para clases de prueba o inscripciones pendientes. Trabaja menos, inscribe más."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Tu academia no necesita solo una página web. <br className="hidden md:block" />
              <span className="text-brand-orange">Necesita un sistema.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-slate-600 leading-relaxed">
              Muchas academias reciben consultas por WhatsApp, formularios o redes sociales, pero pierden oportunidades porque no responden rápido, no hacen seguimiento o no tienen un proceso claro. <strong className="text-brand-darkblue font-semibold">Lingo Code conecta tu sitio web, WhatsApp, formularios y automatizaciones</strong> para ayudarte a convertir más interesados en alumnos inscritos.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <FadeIn key={index} delay={0.3 + (index * 0.1)} direction="up">
              <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 h-full border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:bg-white/60 transition-all duration-300">
                <div className="bg-white/80 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-white">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{card.title}</h3>
                <p className="text-slate-600">{card.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

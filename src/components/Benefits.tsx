import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { CheckCircle2, TrendingUp } from 'lucide-react';

export function Benefits() {
  const benefits = [
    "Más interesados organizados",
    "Respuesta más rápida",
    "Menos leads perdidos",
    "Mejor seguimiento",
    "Más clases de prueba agendadas",
    "Más alumnos inscritos",
    "Mejor experiencia para el estudiante"
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2">
            <FadeIn>
              <div className="inline-flex items-center justify-center p-3 bg-brand-orange/20 text-brand-orange rounded-xl mb-6 backdrop-blur-md border border-brand-orange/20">
                <TrendingUp size={28} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-brand-darkblue">
                Diseñado para academias que quieren <span className="text-brand-orange">crecer con orden</span>
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                El desorden cuesta matrículas. Implementa un sistema que te permita escalar tus alumnos sin aumentar tus horas de trabajo administrativo.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <FadeIn key={index} delay={0.3 + (index * 0.05)} direction="up">
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-brand-light transition-colors">
                    <CheckCircle2 className="text-brand-orange shrink-0" size={20} />
                    <span className="font-medium text-slate-700">{benefit}</span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <FadeIn delay={0.4} direction="left">
              <div className="relative rounded-3xl overflow-hidden bg-white/40 backdrop-blur-xl aspect-square md:aspect-[4/3] flex items-center justify-center border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.05)]">
                {/* Abstract graphic representing growth & order */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-lightblue/20 to-transparent"></div>
                
                <div className="relative z-10 w-3/4 space-y-4">
                  <div className="h-12 bg-white/80 backdrop-blur-md border border-white rounded-xl shadow-sm w-full flex items-center px-4 gap-4 animate-float" style={{ animationDelay: '0s' }}>
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600"><CheckCircle2 size={14}/></div>
                    <div className="h-3 w-1/3 bg-slate-200/80 rounded"></div>
                  </div>
                  <div className="h-12 bg-white/80 backdrop-blur-md border border-white rounded-xl shadow-sm w-5/6 flex items-center px-4 gap-4 animate-float" style={{ animationDelay: '0.5s' }}>
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600"><CheckCircle2 size={14}/></div>
                    <div className="h-3 w-1/2 bg-slate-200/80 rounded"></div>
                  </div>
                  <div className="h-12 bg-white/80 backdrop-blur-md border border-white rounded-xl shadow-sm w-full flex items-center px-4 gap-4 animate-float" style={{ animationDelay: '1s' }}>
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600"><CheckCircle2 size={14}/></div>
                    <div className="h-3 w-2/3 bg-slate-200/80 rounded"></div>
                  </div>
                  <div className="h-12 bg-white/30 backdrop-blur-sm border border-dashed border-slate-300 rounded-xl w-3/4 flex items-center px-4 gap-4">
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Button } from './ui/Button';

export function CTA() {
  return (
    <section className="py-24 bg-brand-orange/95 backdrop-blur-xl relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-white/20 rounded-full blur-3xl mix-blend-overlay"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] bg-brand-darkblue/20 rounded-full blur-[100px] mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            ¿Quieres convertir tu academia en un sistema de inscripción?
          </h2>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
            Agenda una consulta gratuita y revisamos qué necesita tu academia para captar, organizar y convertir más interesados.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <Button 
            href="#contacto" 
            variant="secondary"
            className="text-lg px-8 py-4 shadow-xl shadow-brand-darkblue/20"
          >
            Solicita una consulta gratis, sin compromiso
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

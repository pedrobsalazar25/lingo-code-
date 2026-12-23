import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Button } from './ui/Button';
import { Globe, MessageCircle, Users, ArrowRight, CalendarCheck, CheckCircle2 } from 'lucide-react';

export function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Shapes are now in App.tsx globally, but we can keep subtle ones here or remove them since App.tsx has them */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-brand-lightblue/20 blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-brand-orange/10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content */}
          <div className="max-w-2xl">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-lightblue-light text-brand-darkblue text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
                Especialistas en Academias
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Convierte tu sitio web en un <span className="text-brand-orange">sistema de inscripción</span> para tu academia
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
                Ayudamos a academias a convertir visitantes del sitio web y consultas por WhatsApp en alumnos inscritos usando páginas web, CRM, formularios, chat y automatización.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-4">
              <Button href="#contacto" variant="primary">
                Solicita una consulta gratis
              </Button>
              <Button href="#servicios" variant="outline">
                Ver servicios
              </Button>
            </FadeIn>
            
            <FadeIn delay={0.5} className="mt-8 flex items-center gap-4 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-1">
                <CheckCircle2 size={18} className="text-brand-lightblue" />
                <span>Sin compromiso</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 size={18} className="text-brand-lightblue" />
                <span>Resultados medibles</span>
              </div>
            </FadeIn>
          </div>

          {/* Visual / Illustration composition */}
          <div className="relative h-[500px] w-full hidden lg:block">
            <FadeIn delay={0.3} direction="left" className="absolute top-[10%] right-[10%] w-full h-full z-10">
              
              {/* Web Node */}
              <div className="absolute top-[20%] left-[10%] bg-white/60 backdrop-blur-xl p-4 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/50 flex items-center gap-3 animate-float" style={{ animationDelay: '0s' }}>
                <div className="bg-brand-lightblue-light/80 p-3 rounded-full text-brand-lightblue">
                  <Globe size={24} />
                </div>
                <div>
                  <p className="font-display font-bold text-slate-800 text-sm">Sitio Web</p>
                  <p className="text-xs text-slate-500">Visitantes</p>
                </div>
              </div>

              {/* Arrow 1 */}
              <div className="absolute top-[32%] left-[40%] text-slate-300">
                <ArrowRight size={24} />
              </div>

              {/* WhatsApp Node */}
              <div className="absolute top-[15%] right-[15%] bg-white/60 backdrop-blur-xl p-4 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/50 flex items-center gap-3 animate-float" style={{ animationDelay: '1s' }}>
                <div className="bg-green-100/80 p-3 rounded-full text-green-600">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="font-display font-bold text-slate-800 text-sm">WhatsApp</p>
                  <p className="text-xs text-slate-500">Consultas</p>
                </div>
              </div>

              {/* CRM Node */}
              <div className="absolute top-[50%] left-[30%] bg-brand-darkblue/80 backdrop-blur-xl p-5 rounded-2xl shadow-[0_8px_32px_rgba(29,69,105,0.4)] border border-brand-darkblue/40 text-white w-64 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display font-bold">GHL CRM</span>
                  <span className="bg-brand-orange text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider">Activo</span>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/10 rounded p-2 flex justify-between text-xs">
                    <span>Nuevos Leads</span>
                    <span className="font-bold">12</span>
                  </div>
                  <div className="bg-white/10 rounded p-2 flex justify-between text-xs">
                    <span>En Seguimiento</span>
                    <span className="font-bold">8</span>
                  </div>
                </div>
              </div>

              {/* Arrow 2 */}
              <div className="absolute top-[65%] right-[35%] text-slate-300 transform rotate-45">
                <ArrowRight size={24} />
              </div>

              {/* Student Node */}
              <div className="absolute bottom-[10%] right-[10%] bg-white/60 backdrop-blur-xl p-4 rounded-2xl shadow-[0_8px_32px_rgba(221,130,57,0.1)] border border-brand-orange/30 flex items-center gap-3 animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="bg-brand-orange/20 p-3 rounded-full text-brand-orange">
                  <Users size={24} />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-orange text-sm">Alumno Inscrito</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                    <CalendarCheck size={12} />
                    <span>Clase agendada</span>
                  </div>
                </div>
              </div>

            </FadeIn>
            
            {/* Background decoration for the visual */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-dashed border-brand-lightblue/30 rounded-full z-0"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] border border-dashed border-brand-lightblue/20 rounded-full z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

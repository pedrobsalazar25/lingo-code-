import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { GraduationCap, ClipboardCheck, Award, CreditCard, BellRing, FileText } from 'lucide-react';

export function AddOn() {
  const features = [
    { icon: <GraduationCap />, title: "Registro de alumnos", desc: "Perfiles detallados por estudiante." },
    { icon: <ClipboardCheck />, title: "Control de asistencia", desc: "Seguimiento ágil por clase o curso." },
    { icon: <FileText />, title: "Exámenes de nivelación", desc: "Evaluaciones automatizadas." },
    { icon: <Award />, title: "Generación de certificados", desc: "Diplomas en PDF al finalizar." },
    { icon: <CreditCard />, title: "Estado de pagos", desc: "Control de cuotas y mensualidades." },
    { icon: <BellRing />, title: "Recordatorios y feedback", desc: "Alertas de clases y encuestas de calidad." },
  ];

  return (
    <section className="py-20 relative overflow-hidden border-t border-white/20">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="bg-brand-lightblue-light/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 overflow-hidden relative border border-white/60 shadow-[0_8px_32px_rgba(104,173,215,0.1)]">
          
          {/* Decor */}
          <div className="absolute top-[-50%] right-[-10%] w-[400px] h-[400px] bg-white/60 rounded-full blur-3xl pointer-events-none mix-blend-overlay"></div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <FadeIn>
                <div className="inline-flex items-center gap-2 bg-brand-lightblue/20 text-brand-darkblue text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-6">
                  Add-on Especial
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Sistema de Alumnos y Certificados
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                  Para academias presenciales que quieren organizar alumnos, asistencia, evaluaciones y certificados <strong className="text-brand-darkblue">sin usar una plataforma de clases online compleja.</strong>
                </p>
              </FadeIn>
              
              <FadeIn delay={0.3}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="text-brand-orange bg-white p-2 rounded-lg shadow-sm">
                        {React.cloneElement(feat.icon as React.ReactElement, { size: 20 })}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm mb-1">{feat.title}</h4>
                        <p className="text-xs text-slate-500">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
            
            <FadeIn delay={0.4} direction="left" className="relative h-full min-h-[300px] hidden lg:flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-lightblue/20 to-brand-orange/10 rounded-2xl border border-white/50 backdrop-blur-sm p-6 flex flex-col gap-4 shadow-xl">
                {/* Mock UI elements */}
                <div className="flex justify-between items-center border-b border-white/40 pb-4">
                  <div className="font-display font-bold text-brand-darkblue">Panel de Alumnos</div>
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-orange">
                    <GraduationCap size={16} />
                  </div>
                </div>
                
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100"></div>
                        <div>
                          <div className="w-24 h-3 bg-slate-200 rounded mb-2"></div>
                          <div className="w-16 h-2 bg-slate-100 rounded"></div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-6 h-6 rounded bg-green-100"></div>
                        <div className="w-6 h-6 rounded bg-brand-lightblue-light"></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-auto bg-brand-orange text-white p-4 rounded-xl flex items-center justify-between shadow-lg shadow-brand-orange/20">
                  <div className="text-sm font-bold">Certificado Generado</div>
                  <Award size={20} />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

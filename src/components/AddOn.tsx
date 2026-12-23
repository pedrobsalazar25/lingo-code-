import React from 'react';
import { GraduationCap, ClipboardCheck, Award, CreditCard, BellRing, FileText } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { StudentCertDashboard } from './illustrations/StudentCertDashboard';
import { GeoCircle } from './illustrations/PopPrimitives';
import { DriftingCloud, FlyingBird, FloatingEduAsset } from './illustrations/PopAssets';

export function AddOn() {
  const features = [
    { icon: <GraduationCap size={20} strokeWidth={2.5} />, title: 'Registro de alumnos', desc: 'Perfiles detallados por estudiante.', bg: '#FF5500', text: '#FFF5E5' },
    { icon: <ClipboardCheck size={20} strokeWidth={2.5} />, title: 'Control de asistencia', desc: 'Seguimiento ágil por clase o curso.', bg: '#09B5BD', text: '#071C2C' },
    { icon: <FileText size={20} strokeWidth={2.5} />, title: 'Exámenes de nivelación', desc: 'Evaluaciones automatizadas.', bg: '#FFC107', text: '#071C2C' },
    { icon: <Award size={20} strokeWidth={2.5} />, title: 'Generación de certificados', desc: 'Diplomas en PDF al finalizar.', bg: '#FF3975', text: '#FFF5E5' },
    { icon: <CreditCard size={20} strokeWidth={2.5} />, title: 'Estado de pagos', desc: 'Control de cuotas y mensualidades.', bg: '#A8D8CC', text: '#071C2C' },
    { icon: <BellRing size={20} strokeWidth={2.5} />, title: 'Recordatorios y feedback', desc: 'Alertas de clases y encuestas de calidad.', bg: '#007D8C', text: '#FFF5E5' },
  ];

  return (
    <section
      id="funcionalidades"
      className="py-20 md:py-28 relative overflow-hidden bg-[#FFF5E5] border-b-[3px] border-[#071C2C]"
    >
      {/* Bauhaus background color panels */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hidden lg:block absolute top-0 left-0 w-10 h-full bg-[#FFC107]" />
        <div className="hidden lg:block absolute top-0 right-0 w-[34%] h-full bg-[#09B5BD]" />
        <div className="hidden lg:block absolute top-0 right-0 w-[18%] h-[42%] bg-[#FF3975]" />
        <GeoCircle
          color="#A8D8CC"
          animation="breathe"
          delay="1.4s"
          className="hidden md:block absolute -bottom-16 left-[18%] w-40 h-40"
          opacity={0.7}
        />
      </div>

      {/* Independent clouds & bird */}
      <DriftingCloud
        size="small"
        className="hidden md:block absolute top-8 left-[38%] w-24 z-0"
        duration="25s"
      />
      <FlyingBird
        color="pink"
        direction="rtl"
        duration="24s"
        className="hidden lg:block absolute top-14 right-0 w-10 z-0"
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left copy & 6 features */}
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="font-display font-bold text-sm text-[#007D8C] mb-3">
                Add-on especial · Gestión presencial
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-[#071C2C] mb-4">
                Sistema de Alumnos y Certificados
              </h2>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="text-[#071C2C]/80 text-base md:text-lg mb-8 leading-relaxed font-medium">
                Para academias presenciales que quieren organizar alumnos, asistencia, evaluaciones y certificados{' '}
                <strong className="text-[#071C2C] font-bold">
                  sin usar una plataforma de clases online compleja.
                </strong>
              </p>
            </FadeIn>

            <FadeIn delay={0.22}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feat) => (
                  <div
                    key={feat.title}
                    className="group bg-white border-[2.5px] border-[#071C2C] rounded-2xl p-3.5 flex items-start gap-3 shadow-[4px_4px_0_#071C2C] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#071C2C] transition-all duration-200"
                  >
                    <div
                      className="w-10 h-10 rounded-xl border-2 border-[#071C2C] flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform duration-200"
                      style={{ backgroundColor: feat.bg, color: feat.text }}
                    >
                      {feat.icon}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[#071C2C] text-sm leading-tight mb-1">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-[#071C2C]/70 leading-snug font-medium">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right interactive illustrated dashboard + floating certificate & books PNGs */}
          <div className="lg:col-span-7 relative">
            <FloatingEduAsset
              asset="certificate"
              alt="Certificado digital generado"
              className="hidden sm:block absolute -top-12 -right-4 w-24 lg:w-28 z-30 pointer-events-none"
              duration="6.5s"
            />
            <FloatingEduAsset
              asset="books"
              alt="Libros educativos"
              className="hidden sm:block absolute -bottom-10 -left-6 w-24 lg:w-28 z-30 pointer-events-none"
              variant="alt"
              delay="1.2s"
            />
            <FadeIn delay={0.25} direction="left">
              <StudentCertDashboard />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

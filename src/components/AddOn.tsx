import React, { useState } from 'react';
import { GraduationCap, ClipboardCheck, Award, CreditCard, BellRing, FileText } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { StudentCertDashboard, type TabKey } from './illustrations/StudentCertDashboard';
import { GeoCircle } from './illustrations/PopPrimitives';
import { DriftingCloud, FlyingBird, FloatingEduAsset } from './illustrations/PopAssets';
import { BrandCharacter } from './illustrations/BrandCharacter';

const TAB_MESSAGES: Record<TabKey, string> = {
  alumnos: 'Gestiona tus alumnos desde un solo lugar.',
  asistencia: 'Organiza el progreso de tus estudiantes.',
  certificados: 'Simplifica la emisión de certificados.',
};

export function AddOn() {
  const [speechText, setSpeechText] = useState('Tus alumnos, siempre organizados.');
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const features = [
    { icon: <GraduationCap size={20} strokeWidth={2.5} />, title: 'Registro de alumnos', desc: 'Perfiles detallados por estudiante.', bg: '#FF5500', text: '#FFF5E5', message: 'Gestiona tus alumnos desde un solo lugar.' },
    { icon: <ClipboardCheck size={20} strokeWidth={2.5} />, title: 'Control de asistencia', desc: 'Seguimiento ágil por clase o curso.', bg: '#09B5BD', text: '#071C2C', message: 'Organiza el progreso de tus estudiantes.' },
    { icon: <FileText size={20} strokeWidth={2.5} />, title: 'Exámenes de nivelación', desc: 'Evaluaciones automatizadas.', bg: '#FFC107', text: '#071C2C', message: 'Organiza el progreso de tus estudiantes.' },
    { icon: <Award size={20} strokeWidth={2.5} />, title: 'Generación de certificados', desc: 'Diplomas en PDF al finalizar.', bg: '#FF3975', text: '#FFF5E5', message: 'Simplifica la emisión de certificados.' },
    { icon: <CreditCard size={20} strokeWidth={2.5} />, title: 'Estado de pagos', desc: 'Control de cuotas y mensualidades.', bg: '#A8D8CC', text: '#071C2C', message: 'Gestiona tus alumnos desde un solo lugar.' },
    { icon: <BellRing size={20} strokeWidth={2.5} />, title: 'Recordatorios y feedback', desc: 'Alertas de clases y encuestas de calidad.', bg: '#007D8C', text: '#FFF5E5', message: 'Organiza el progreso de tus estudiantes.' },
  ];

  return (
    <section
      id="funcionalidades"
      className="py-20 md:py-28 relative overflow-hidden bg-[#FFF5E5]"
    >
      {/* Bauhaus background color panels flowing organically into neighboring sections */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hidden lg:block absolute top-0 left-0 w-10 h-full bg-[#FFC107]" />
        <div className="hidden lg:block absolute top-0 right-0 w-[34%] h-full bg-[#09B5BD]" />
        <div className="hidden lg:block absolute top-0 right-0 w-[18%] h-[42%] bg-[#FF3975] animate-block-shift-alt" />
        <div className="hidden md:block absolute -bottom-12 left-[22%] w-48 h-24 rounded-t-full bg-[#007D8C] animate-semi-rock" />
        <GeoCircle
          color="#A8D8CC"
          animation="breathe"
          delay="1.4s"
          className="hidden md:block absolute -bottom-16 left-[10%] w-44 h-44"
          opacity={0.75}
        />
        <GeoCircle
          color="#FFC107"
          animation="orbit"
          className="hidden lg:block absolute bottom-12 right-[38%] w-10 h-10"
          opacity={0.85}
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
        {/* Top row: Copy & 6 interactive feature tiles */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10 md:mb-12">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="font-display font-bold text-sm text-[#007D8C] mb-3">
                Add-on especial · Gestión presencial
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.05rem,3.6vw,3rem)] leading-[1.06] tracking-[-0.026em] text-[#071C2C] mb-4">
                Sistema de Alumnos y Certificados
              </h2>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="text-[#071C2C]/85 text-base md:text-lg leading-relaxed font-medium">
                Para academias presenciales que quieren organizar alumnos, asistencia, evaluaciones y certificados{' '}
                <strong className="text-[#071C2C] font-bold">
                  sin usar una plataforma de clases online compleja.
                </strong>
              </p>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {features.map((feat) => {
                  const isActive = activeFeature === feat.title;
                  return (
                    <button
                      key={feat.title}
                      type="button"
                      onMouseEnter={() => {
                        setActiveFeature(feat.title);
                        setSpeechText(feat.message);
                      }}
                      onFocus={() => {
                        setActiveFeature(feat.title);
                        setSpeechText(feat.message);
                      }}
                      onClick={() => {
                        setActiveFeature(feat.title);
                        setSpeechText(feat.message);
                      }}
                      className={`text-left group bg-white border-[2.5px] border-[#071C2C] rounded-2xl p-3.5 flex items-start gap-3 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF3975] ${
                        isActive
                          ? '-translate-y-0.5 shadow-[6px_6px_0_#FF3975]'
                          : 'shadow-[4px_4px_0_#071C2C] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#FF3975]'
                      }`}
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
                        <p className="text-xs text-[#071C2C]/75 leading-snug font-medium">
                          {feat.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Bottom asymmetrical showcase: academic specialist at ~85-95% of dashboard height */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-4 items-end">
          <div className="lg:col-span-4 flex justify-center lg:justify-center">
            <BrandCharacter
              variant="certificates"
              speechText={speechText}
              speechPosition="top-right"
              ambientDuration="9.2s"
              ambientDelay="1.4s"
              parallaxStrength={5}
              heightClassName="h-[380px] sm:h-[420px] lg:h-[420px] xl:h-[455px]"
            />
          </div>

          <div className="lg:col-span-8 relative lg:pb-2">
            <FloatingEduAsset
              asset="certificate"
              alt="Certificado digital generado"
              className="hidden sm:block absolute -top-12 -right-3 w-20 lg:w-24 z-30 pointer-events-none"
              duration="6.5s"
            />
            <FloatingEduAsset
              asset="books"
              alt="Libros educativos"
              className="hidden sm:block absolute -bottom-8 -right-4 w-20 lg:w-24 z-30 pointer-events-none"
              variant="alt"
              delay="1.2s"
            />
            <FadeIn delay={0.22} direction="left">
              <StudentCertDashboard
                onTabChange={(tab) => {
                  setActiveFeature(null);
                  setSpeechText(TAB_MESSAGES[tab]);
                }}
              />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

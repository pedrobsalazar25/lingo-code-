import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  MonitorSmartphone,
  MessageSquareShare,
  Settings2,
  CalendarDays,
  LayoutTemplate,
  FormInput,
  BotMessageSquare,
  Users,
  MailWarning,
  MessageCircle,
  Clock,
  Star,
  Headset,
  Sparkles,
} from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { ModernTowerSkyline } from './illustrations/Landmarks';
import { GeoCircle } from './illustrations/PopPrimitives';
import { DriftingCloud, FlyingBird, FloatingEduAsset } from './illustrations/PopAssets';
import { BrandCharacter } from './illustrations/BrandCharacter';

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const towerParallaxY = useTransform(scrollYProgress, [0, 1], [36, -24]);

  const accentColors = ['#09B5BD', '#FFC107', '#FF3975', '#FF5500', '#A8D8CC'];

  const [activeService, setActiveService] = useState<string | null>(null);

  const DEFAULT_SPEECH = 'Tu academia, conectada.';

  const services = [
    { name: 'Diseño web & Landing pages', icon: <MonitorSmartphone size={22} strokeWidth={2.4} />, message: 'Todo comienza con una buena presencia digital.' },
    { name: 'Páginas de cursos', icon: <LayoutTemplate size={22} strokeWidth={2.4} />, message: 'Todo comienza con una buena presencia digital.' },
    { name: 'Formularios de contacto', icon: <FormInput size={22} strokeWidth={2.4} />, message: 'Convierte visitas en nuevas oportunidades.' },
    { name: 'Botón flotante de WhatsApp', icon: <MessageCircle size={22} strokeWidth={2.4} />, message: 'Conecta tu sitio web con tus futuros alumnos.' },
    { name: 'Chat en vivo', icon: <MessageSquareShare size={22} strokeWidth={2.4} />, message: 'Conecta tu sitio web con tus futuros alumnos.' },
    { name: 'Configuración de GHL CRM', icon: <Settings2 size={22} strokeWidth={2.4} />, message: 'Convierte visitas en nuevas oportunidades.' },
    { name: 'Pipelines de leads', icon: <Users size={22} strokeWidth={2.4} />, message: 'Convierte visitas en nuevas oportunidades.' },
    { name: 'Email/SMS follow-up', icon: <MailWarning size={22} strokeWidth={2.4} />, message: 'Conecta tu sitio web con tus futuros alumnos.' },
    { name: 'Automatización de WhatsApp', icon: <BotMessageSquare size={22} strokeWidth={2.4} />, message: 'Conecta tu sitio web con tus futuros alumnos.' },
    { name: 'Calendario de reservas', icon: <CalendarDays size={22} strokeWidth={2.4} />, message: 'Todo comienza con una buena presencia digital.' },
    { name: 'Recordatorios de clases de prueba', icon: <Clock size={22} strokeWidth={2.4} />, message: 'Conecta tu sitio web con tus futuros alumnos.' },
    { name: 'AI chatbot', icon: <Sparkles size={22} strokeWidth={2.4} />, message: 'Conecta tu sitio web con tus futuros alumnos.' },
    { name: 'Solicitud de reseñas de Google', icon: <Star size={22} strokeWidth={2.4} />, message: 'Todo comienza con una buena presencia digital.' },
    { name: 'Soporte mensual y optimización', icon: <Headset size={22} strokeWidth={2.4} />, message: 'Convierte visitas en nuevas oportunidades.' },
  ];

  const speechText =
    services.find((s) => s.name === activeService)?.message ?? DEFAULT_SPEECH;

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="py-20 md:py-28 bg-[#007D8C] text-[#FFF5E5] overflow-hidden relative"
    >
      {/* Geometric travel poster background panels & creative bottom transition */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-full bg-[#071C2C]/22 hidden lg:block animate-block-shift-alt" />
        <div className="absolute bottom-0 left-0 w-32 h-48 bg-[#09B5BD]/40 hidden md:block animate-block-shift" />
        <GeoCircle
          color="#09B5BD"
          animation="breathe"
          className="absolute -top-24 left-[36%] w-72 h-72"
          opacity={0.35}
        />
        <GeoCircle
          color="#FFC107"
          animation="float"
          delay="1.8s"
          className="hidden md:block absolute top-24 left-12 w-14 h-14"
          opacity={0.9}
        />
        {/* Bottom-left curved transition linking down into Plans pink/cream */}
        <div className="hidden md:block absolute -bottom-10 left-[14%] w-52 h-24 rounded-t-full bg-[#FF3975]" />
      </div>

      {/* Independent cloud, bird & educational layers */}
      <DriftingCloud
        size="small"
        reverse
        className="hidden md:block absolute top-12 right-56 w-28 opacity-90 z-0"
        duration="26s"
      />
      <DriftingCloud
        size="large"
        className="hidden lg:block absolute bottom-0 left-10 w-40 opacity-85 z-0"
        duration="30s"
      />
      <FlyingBird
        color="pink"
        direction="ltr"
        duration="21s"
        delay="3s"
        className="hidden md:block absolute top-16 left-0 w-10 z-0"
      />
      <FloatingEduAsset
        asset="graduationCap"
        alt=""
        className="hidden xl:block absolute top-16 right-10 w-20 z-10 pointer-events-none"
        variant="alt"
        duration="8s"
      />

      {/* Right edge modern tower skyline with subtle scroll parallax */}
      <motion.div
        style={{ y: towerParallaxY }}
        aria-hidden="true"
        className="hidden lg:block absolute right-0 bottom-0 w-56 xl:w-64 z-0"
      >
        <ModernTowerSkyline className="w-full h-auto" />
      </motion.div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 lg:pr-12 xl:pr-24">
        <div className="max-w-2xl mb-8 md:mb-10">
          <FadeIn>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,3.9vw,3.3rem)] leading-[1.06] tracking-[-0.028em] text-[#FFF5E5] mb-4">
              Soluciones digitales para academias
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-[#FFF5E5] text-base md:text-lg leading-relaxed font-medium">
              Todo lo que necesitas para atraer, capturar y cerrar matrículas en un solo ecosistema integrado.
            </p>
          </FadeIn>
        </div>

        {/* Asymmetrical editorial composition: digital consultant at ~90-100% of service grid height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-5 items-end">
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-start">
            <BrandCharacter
              variant="casual"
              speechText={speechText}
              speechPosition="top-left"
              ambientDuration="8.5s"
              ambientDelay="0s"
              parallaxStrength={6}
              heightClassName="h-[430px] sm:h-[490px] lg:h-[580px] xl:h-[630px]"
            />
          </div>

          <div
            className="lg:col-span-7 xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4"
            onMouseLeave={() => setActiveService(null)}
          >
            {services.map((service, index) => {
              const accent = accentColors[index % accentColors.length];
              const isActive = activeService === service.name;
              return (
                <FadeIn key={service.name} delay={0.03 * (index % 6)} direction="up">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveService(service.name)}
                    onFocus={() => setActiveService(service.name)}
                    onClick={() => setActiveService(service.name)}
                    className={`w-full text-left group h-full bg-[#FFF5E5] text-[#071C2C] border-[2.5px] border-[#071C2C] rounded-2xl p-3.5 md:p-4 flex items-center gap-3.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107] ${
                      isActive
                        ? '-translate-x-0.5 -translate-y-1 shadow-[7px_7px_0_#FFC107]'
                        : 'shadow-[5px_5px_0_#071C2C] hover:-translate-x-0.5 hover:-translate-y-1 hover:shadow-[7px_7px_0_#FFC107]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 md:w-11 md:h-11 rounded-xl border-[2.5px] border-[#071C2C] flex items-center justify-center shrink-0 text-[#071C2C] transition-transform duration-200 ${
                        isActive ? 'rotate-6 scale-105' : 'group-hover:rotate-6 group-hover:scale-105'
                      }`}
                      style={{ backgroundColor: accent }}
                    >
                      {service.icon}
                    </div>
                    <span className="font-display font-bold text-sm md:text-[15px] leading-snug text-[#071C2C]">
                      {service.name}
                    </span>
                  </button>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

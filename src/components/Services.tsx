import React from 'react';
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

export function Services() {
  const accentColors = ['#09B5BD', '#FFC107', '#FF3975', '#FF5500', '#A8D8CC'];

  const services = [
    { name: 'Diseño web & Landing pages', icon: <MonitorSmartphone size={22} strokeWidth={2.4} /> },
    { name: 'Páginas de cursos', icon: <LayoutTemplate size={22} strokeWidth={2.4} /> },
    { name: 'Formularios de contacto', icon: <FormInput size={22} strokeWidth={2.4} /> },
    { name: 'Botón flotante de WhatsApp', icon: <MessageCircle size={22} strokeWidth={2.4} /> },
    { name: 'Chat en vivo', icon: <MessageSquareShare size={22} strokeWidth={2.4} /> },
    { name: 'Configuración de GHL CRM', icon: <Settings2 size={22} strokeWidth={2.4} /> },
    { name: 'Pipelines de leads', icon: <Users size={22} strokeWidth={2.4} /> },
    { name: 'Email/SMS follow-up', icon: <MailWarning size={22} strokeWidth={2.4} /> },
    { name: 'Automatización de WhatsApp', icon: <BotMessageSquare size={22} strokeWidth={2.4} /> },
    { name: 'Calendario de reservas', icon: <CalendarDays size={22} strokeWidth={2.4} /> },
    { name: 'Recordatorios de clases de prueba', icon: <Clock size={22} strokeWidth={2.4} /> },
    { name: 'AI chatbot', icon: <Sparkles size={22} strokeWidth={2.4} /> },
    { name: 'Solicitud de reseñas de Google', icon: <Star size={22} strokeWidth={2.4} /> },
    { name: 'Soporte mensual y optimización', icon: <Headset size={22} strokeWidth={2.4} /> },
  ];

  return (
    <section
      id="servicios"
      className="py-20 md:py-28 bg-[#007D8C] text-[#FFF5E5] overflow-hidden relative border-b-[3px] border-[#071C2C]"
    >
      {/* Geometric travel poster background panels */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-44 h-full bg-[#071C2C]/25 hidden lg:block" />
        <div className="absolute bottom-0 left-0 w-24 h-44 bg-[#09B5BD]/40 hidden md:block" />
        <GeoCircle
          color="#09B5BD"
          animation="breathe"
          className="absolute -top-24 left-[36%] w-64 h-64"
          opacity={0.35}
        />
        <GeoCircle
          color="#FFC107"
          animation="float"
          delay="1.8s"
          className="hidden md:block absolute top-24 left-12 w-12 h-12"
          opacity={0.9}
        />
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
        className="hidden lg:block absolute bottom-0 left-10 w-36 opacity-85 z-0"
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
        className="hidden xl:block absolute bottom-10 left-8 w-20 z-10 pointer-events-none"
        variant="alt"
        duration="8s"
      />

      {/* Right edge modern tower skyline */}
      <div aria-hidden="true" className="hidden lg:block absolute right-0 bottom-0 w-52 xl:w-60 z-0">
        <ModernTowerSkyline className="w-full h-auto" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 lg:pr-44 xl:pr-52">
        <div className="max-w-2xl mb-12 md:mb-14">
          <FadeIn>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.025em] text-[#FFF5E5] mb-4">
              Soluciones digitales para academias
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-[#FFF5E5]/90 text-base md:text-lg leading-relaxed font-medium">
              Todo lo que necesitas para atraer, capturar y cerrar matrículas en un solo ecosistema integrado.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {services.map((service, index) => {
            const accent = accentColors[index % accentColors.length];
            return (
              <FadeIn key={service.name} delay={0.04 * (index % 6)} direction="up">
                <div className="group h-full bg-[#FFF5E5] text-[#071C2C] border-[2.5px] border-[#071C2C] rounded-2xl p-4 md:p-5 flex items-center gap-3.5 shadow-[5px_5px_0_#071C2C] hover:-translate-x-0.5 hover:-translate-y-1 hover:shadow-[7px_7px_0_#FFC107] transition-all duration-200">
                  <div
                    className="w-11 h-11 rounded-xl border-[2.5px] border-[#071C2C] flex items-center justify-center shrink-0 text-[#071C2C] group-hover:rotate-6 group-hover:scale-105 transition-transform duration-200"
                    style={{ backgroundColor: accent }}
                  >
                    {service.icon}
                  </div>
                  <span className="font-display font-bold text-sm md:text-[15px] leading-snug text-[#071C2C]">
                    {service.name}
                  </span>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { FadeIn } from './ui/FadeIn';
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
  Headset
} from 'lucide-react';

export function Services() {
  const services = [
    { name: "Diseño web & Landing pages", icon: <MonitorSmartphone size={24} /> },
    { name: "Páginas de cursos", icon: <LayoutTemplate size={24} /> },
    { name: "Formularios de contacto", icon: <FormInput size={24} /> },
    { name: "Botón flotante de WhatsApp", icon: <MessageCircle size={24} /> },
    { name: "Chat en vivo", icon: <MessageSquareShare size={24} /> },
    { name: "Configuración de GHL CRM", icon: <Settings2 size={24} /> },
    { name: "Pipelines de leads", icon: <Users size={24} /> },
    { name: "Email/SMS follow-up", icon: <MailWarning size={24} /> },
    { name: "Automatización de WhatsApp", icon: <BotMessageSquare size={24} /> },
    { name: "Calendario de reservas", icon: <CalendarDays size={24} /> },
    { name: "Recordatorios de clases de prueba", icon: <Clock size={24} /> },
    { name: "AI chatbot", icon: <BotMessageSquare size={24} /> },
    { name: "Solicitud de reseñas de Google", icon: <Star size={24} /> },
    { name: "Soporte mensual y optimización", icon: <Headset size={24} /> },
  ];

  return (
    <section id="servicios" className="py-24 bg-brand-darkblue/95 backdrop-blur-2xl text-white overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-full h-full bg-blue-900/10 blur-[120px] rounded-full translate-x-1/2 mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/10 blur-[120px] rounded-full -translate-x-1/2 mix-blend-screen pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="mb-16 md:w-2/3">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Soluciones digitales para academias
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-blue-100/80 text-lg">
              Todo lo que necesitas para atraer, capturar y cerrar matrículas en un solo ecosistema integrado.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <FadeIn key={index} delay={0.1 + (index * 0.05)} direction="up">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 flex items-center gap-4 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
                <div className="text-brand-orange">
                  {service.icon}
                </div>
                <span className="font-medium text-sm text-blue-50 leading-tight">
                  {service.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

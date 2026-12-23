import React, { useRef, useEffect } from 'react';
import { FadeIn } from './ui/FadeIn';
import { Button } from './ui/Button';
import { Check } from 'lucide-react';

export function Plans() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = carouselRef.current;
    if (!scrollContainer) return;

    let intervalId: NodeJS.Timeout;
    
    const startAutoplay = () => {
      intervalId = setInterval(() => {
        if (window.innerWidth >= 1024) return; // Only on mobile/tablet
        
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
        
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollContainer.scrollBy({ left: clientWidth * 0.85, behavior: 'smooth' });
        }
      }, 3000);
    };

    startAutoplay();

    // Pause on interaction
    const handleTouch = () => {
      clearInterval(intervalId);
      // Optional: resume after some time of inactivity
      // setTimeout(startAutoplay, 5000);
    };

    scrollContainer.addEventListener('touchstart', handleTouch, { passive: true });
    scrollContainer.addEventListener('mousedown', handleTouch, { passive: true });

    return () => {
      clearInterval(intervalId);
      scrollContainer.removeEventListener('touchstart', handleTouch);
      scrollContainer.removeEventListener('mousedown', handleTouch);
    };
  }, []);

  const plans = [
    {
      name: "Presencia Inteligente",
      target: "Para academias que necesitan una web profesional para presentar cursos y recibir consultas.",
      features: [
        "Landing page o sitio web simple",
        "Hasta 5 páginas de cursos",
        "Botón de WhatsApp y Chat en vivo",
        "Formulario de contacto",
        "Diseño adaptado a móviles (Mobile-first)",
        "Llamado a la acción (CTA) optimizado"
      ]
    },
    {
      name: "Sistema de Inscripción",
      target: "Para academias que quieren dejar de perder leads y organizar a los interesados.",
      popular: true,
      features: [
        "Todo lo del Plan Presencia Inteligente",
        "Configuración de GHL CRM",
        "Pipeline de leads (Embudo de ventas)",
        "Notificaciones de nuevos leads",
        "Automatización básica de seguimiento",
        "Calendario de reservas y recordatorios",
        "Email / SMS básico",
        "Soporte mensual"
      ]
    },
    {
      name: "Academia Automatizada",
      target: "Para academias que quieren un sistema completo para escalar sus matrículas.",
      features: [
        "Todo lo del Plan Sistema de Inscripción",
        "Embudos de venta por curso (Funnels)",
        "Seguimiento avanzado WhatsApp/Email/SMS",
        "AI Chatbot para responder dudas 24/7",
        "Campañas de reactivación de leads antiguos",
        "Solicitud automática de reseñas en Google",
        "Reportes avanzados de conversión",
        "Optimización mensual continua"
      ]
    }
  ];

  return (
    <section id="planes" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Planes según la etapa de tu academia
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-slate-600 text-lg">
              Planes personalizados según las necesidades de tu academia. Sin importar tu tamaño, tenemos una solución para ayudarte a crecer.
            </p>
          </FadeIn>
        </div>

        <div 
          ref={carouselRef}
          className="flex lg:grid lg:grid-cols-3 gap-6 lg:gap-8 items-start overflow-x-auto snap-x snap-mandatory pb-10 -mx-6 px-6 lg:mx-0 lg:px-0 lg:pb-0 hide-scrollbar"
        >
          {plans.map((plan, index) => (
            <FadeIn key={index} delay={0.2 + (index * 0.1)} direction="up" className="h-full min-w-[85vw] sm:min-w-[350px] lg:min-w-0 snap-center">
              <div className={`h-full bg-white/40 backdrop-blur-xl rounded-3xl p-8 border flex flex-col relative transition-all duration-300 hover:bg-white/60 ${
                plan.popular 
                  ? 'border-brand-orange/50 shadow-[0_8px_32px_rgba(221,130,57,0.15)] transform lg:-translate-y-4' 
                  : 'border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
              }`}>
                
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-orange to-brand-orange-hover text-white text-sm font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-lg shadow-brand-orange/30">
                    Más Recomendado
                  </div>
                )}

                <h3 className={`text-2xl font-bold mb-3 ${plan.popular ? 'text-brand-orange' : 'text-brand-darkblue'}`}>
                  {plan.name}
                </h3>
                
                <p className="text-slate-500 text-sm mb-6 pb-6 border-b border-slate-100 min-h-[80px]">
                  {plan.target}
                </p>

                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-slate-700 text-sm">
                      <Check size={18} className="text-brand-lightblue shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 mt-auto">
                  <Button 
                    href="#contacto" 
                    variant={plan.popular ? 'primary' : 'outline'} 
                    className="w-full"
                  >
                    Consultar plan
                  </Button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

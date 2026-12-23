import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Check } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { Button } from './ui/Button';
import { CitySkylineCluster } from './illustrations/Landmarks';
import { GeoCircle } from './illustrations/PopPrimitives';
import { POP_ASSETS, DriftingCloud, FlyingBird } from './illustrations/PopAssets';
import { useMouseParallax } from '../hooks/useMouseParallax';

export function Plans() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { x, y } = useMouseParallax();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const sydneyParallaxY = useTransform(scrollYProgress, [0, 1], [34, -22]);

  useEffect(() => {
    const scrollContainer = carouselRef.current;
    if (!scrollContainer) return;

    let intervalId: ReturnType<typeof setInterval>;

    const startAutoplay = () => {
      intervalId = setInterval(() => {
        if (window.innerWidth >= 1024) return;

        const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;

        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollContainer.scrollBy({ left: clientWidth * 0.85, behavior: 'smooth' });
        }
      }, 3200);
    };

    startAutoplay();

    const handleTouch = () => {
      clearInterval(intervalId);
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
      name: 'Presencia Inteligente',
      target: 'Para academias que necesitan una web profesional para presentar cursos y recibir consultas.',
      checkColor: '#09B5BD',
      features: [
        'Landing page o sitio web simple',
        'Hasta 5 páginas de cursos',
        'Botón de WhatsApp y Chat en vivo',
        'Formulario de contacto',
        'Diseño adaptado a móviles (Mobile-first)',
        'Llamado a la acción (CTA) optimizado',
      ],
    },
    {
      name: 'Sistema de Inscripción',
      target: 'Para academias que quieren dejar de perder leads y organizar a los interesados.',
      popular: true,
      checkColor: '#FF5500',
      features: [
        'Todo lo del Plan Presencia Inteligente',
        'Configuración de GHL CRM',
        'Pipeline de leads (Embudo de ventas)',
        'Notificaciones de nuevos leads',
        'Automatización básica de seguimiento',
        'Calendario de reservas y recordatorios',
        'Email / SMS básico',
        'Soporte mensual',
      ],
    },
    {
      name: 'Academia Automatizada',
      target: 'Para academias que quieren un sistema completo para escalar sus matrículas.',
      checkColor: '#007D8C',
      features: [
        'Todo lo del Plan Sistema de Inscripción',
        'Embudos de venta por curso (Funnels)',
        'Seguimiento avanzado WhatsApp/Email/SMS',
        'AI Chatbot para responder dudas 24/7',
        'Campañas de reactivación de leads antiguos',
        'Solicitud automática de reseñas en Google',
        'Reportes avanzados de conversión',
        'Optimización mensual continua',
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="planes"
      className="pt-20 md:pt-28 pb-16 md:pb-52 lg:pb-56 relative overflow-hidden bg-[#FFF5E5]"
    >
      {/* Vibrant Pop-Poster geometric color blocks framing the pricing cards */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[18%] -left-16 w-[44%] h-[58%] bg-[#FF3975] rounded-tr-[140px] hidden md:block animate-block-shift" />
        <div className="absolute top-[14%] right-0 w-[30%] h-[56%] bg-[#FF3975] rounded-bl-[120px] hidden md:block animate-block-shift-alt" />
        <div className="absolute bottom-0 right-0 w-[44%] h-[42%] bg-[#FFC107] hidden md:block" />
        <GeoCircle
          color="#09B5BD"
          animation="breathe"
          delay="1s"
          className="hidden lg:block absolute top-14 left-[10%] w-28 h-28"
          opacity={0.75}
        />
        <GeoCircle
          color="#FF5500"
          animation="orbit"
          className="hidden lg:block absolute top-[44%] left-[4%] w-9 h-9"
          opacity={0.85}
        />
        {/* Creative bottom transition bar matching AddOn's left/right accents */}
        <div className="hidden lg:block absolute bottom-0 left-0 w-10 h-16 bg-[#FFC107]" />
      </div>

      {/* Independent cloud & curved-path bird layers */}
      <DriftingCloud
        size="small"
        className="hidden md:block absolute top-[18%] left-8 w-28 z-0"
        duration="24s"
        delay="1.5s"
      />
      <DriftingCloud
        size="large"
        className="hidden lg:block absolute bottom-0 left-[28%] w-44 z-0 opacity-90"
        duration="30s"
      />
      <FlyingBird
        color="teal"
        direction="ltr"
        duration="22s"
        className="hidden md:block absolute top-14 left-0 w-10 z-0"
      />
      <FlyingBird
        color="orange"
        direction="rtl"
        duration="25s"
        delay="8s"
        className="hidden lg:block absolute top-24 right-0 w-11 z-0"
      />

      {/* Left skyline accent */}
      <div aria-hidden="true" className="hidden lg:block absolute bottom-0 left-0 w-56 z-0">
        <CitySkylineCluster className="w-full h-auto" palette={['#071C2C', '#FF5500', '#09B5BD', '#FFC107', '#007D8C']} />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Crisp high-contrast warm cream framing over the colorful poster backdrop */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14 bg-[#FFF5E5]/95 rounded-3xl px-6 py-6 md:px-10 md:py-7">
          <FadeIn>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,3.9vw,3.3rem)] leading-[1.06] tracking-[-0.028em] text-[#071C2C] mb-3.5">
              Planes según la etapa de tu academia
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-[#071C2C]/85 text-base md:text-lg leading-relaxed font-medium">
              Planes personalizados según las necesidades de tu academia. Sin importar tu tamaño, tenemos una solución para ayudarte a crecer.
            </p>
          </FadeIn>
        </div>

        <div
          ref={carouselRef}
          className="flex lg:grid lg:grid-cols-3 gap-6 lg:gap-8 items-stretch overflow-x-auto lg:overflow-visible snap-x snap-mandatory pt-8 pb-12 -mx-6 px-6 lg:mx-0 lg:px-0 lg:pb-14 hide-scrollbar"
        >
          {plans.map((plan, index) => (
            <FadeIn
              key={plan.name}
              delay={0.12 + index * 0.1}
              direction="up"
              className="h-full min-w-[85vw] sm:min-w-[360px] lg:min-w-0 snap-center flex"
            >
              <div
                className={`w-full rounded-3xl bg-[#FFF5E5] border-[3px] flex flex-col relative transition-all duration-200 hover:-translate-y-1.5 overflow-hidden ${
                  plan.popular
                    ? 'border-[#FF5500] ring-[3px] ring-[#071C2C] shadow-[10px_10px_0_#071C2C] lg:-translate-y-4'
                    : 'border-[#071C2C] shadow-[8px_8px_0_#071C2C]'
                }`}
              >
                {plan.popular && (
                  <div className="bg-[#FF5500] text-white font-display font-bold text-sm text-center py-2.5 border-b-[3px] border-[#071C2C] tracking-wide">
                    Más Recomendado
                  </div>
                )}

                <div className="p-7 md:p-8 flex flex-col flex-grow">
                  <h3
                    className={`font-display font-extrabold text-2xl mb-3 ${
                      plan.popular ? 'text-[#FF5500]' : 'text-[#071C2C]'
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <p className="text-[#071C2C]/80 text-sm leading-relaxed mb-6 pb-6 border-b-[2px] border-[#071C2C]/15 min-h-[76px] font-medium">
                    {plan.target}
                  </p>

                  <ul className="space-y-3.5 mb-8 flex-grow">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[#071C2C] text-sm font-medium">
                        <span
                          className="w-5 h-5 rounded-md border-2 border-[#071C2C] flex items-center justify-center shrink-0 mt-0.5 text-[#071C2C]"
                          style={{ backgroundColor: plan.popular ? '#FFC107' : plan.checkColor }}
                        >
                          <Check size={12} strokeWidth={3.5} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 mt-auto">
                    <Button
                      href="#contacto"
                      variant={plan.popular ? 'primary' : 'outline'}
                      className="w-full"
                    >
                      Consultar plan
                    </Button>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Larger, More Prominent Sydney Opera House Skyline PNG with scroll + mouse parallax */}
      <motion.div
        style={{ y: sydneyParallaxY }}
        aria-hidden="true"
        className="mt-6 md:mt-0 md:absolute bottom-0 right-0 w-[330px] sm:w-[440px] lg:w-[540px] xl:w-[600px] z-10 pointer-events-none mx-auto md:mx-0"
      >
        <div
          style={{
            transform: `translate3d(${x * -7}px, ${y * -3}px, 0)`,
            transition: 'transform 260ms ease-out',
          }}
        >
          <img
            src={POP_ASSETS.sydneySkyline}
            alt="Ilustración geométrica de Sídney con la Ópera y el puente de la bahía"
            loading="lazy"
            draggable={false}
            className="w-full h-auto block select-none"
          />
        </div>
      </motion.div>
    </section>
  );
}

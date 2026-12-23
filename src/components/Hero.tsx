import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { Button } from './ui/Button';
import { HeroDashboard } from './illustrations/HeroDashboard';
import { GeoCircle } from './illustrations/PopPrimitives';
import { POP_ASSETS, DriftingCloud, FlyingBird, FloatingEduAsset } from './illustrations/PopAssets';
import { useMouseParallax } from '../hooks/useMouseParallax';

export function Hero() {
  const { x, y } = useMouseParallax();

  return (
    <section
      id="inicio"
      className="relative pt-24 md:pt-28 pb-12 md:pb-16 lg:pt-32 lg:pb-14 overflow-hidden bg-[#FFF5E5] border-b-[3px] border-[#071C2C]"
    >
      {/* Layer 1: Independent Geometric Color Blocks, Sun & Circles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block absolute top-0 right-0 w-[56%] h-full bg-[#A8D8CC]"
        />
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block absolute top-0 right-0 w-[18%] h-[62%] bg-[#09B5BD]"
        />
        <div
          style={{
            transform: `translate3d(${x * 16}px, ${y * 12}px, 0)`,
            transition: 'transform 280ms ease-out',
          }}
        >
          <GeoCircle
            color="#FFC107"
            animation="breathe"
            className="hidden md:block absolute -top-20 -left-20 w-44 h-44"
            opacity={0.45}
          />
          <GeoCircle
            color="#FF3975"
            animation="float"
            delay="1.2s"
            className="hidden md:block absolute bottom-10 left-[41%] w-16 h-16"
            opacity={0.85}
          />
        </div>
        <div className="absolute bottom-0 left-0 w-36 h-5 bg-[#FF5500] border-t-[2.5px] border-r-[2.5px] border-[#071C2C]" />
        <div className="absolute bottom-0 left-36 w-20 h-5 bg-[#FFC107] border-t-[2.5px] border-r-[2.5px] border-[#071C2C]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Bold Pop-Poster Headline & CTAs */}
          <div className="lg:col-span-5 max-w-2xl">
            <FadeIn immediate delay={0.05} direction="down">
              <p className="font-display font-bold text-sm text-[#007D8C] mb-4 flex items-center gap-2">
                <span>Especialistas en academias</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#071C2C]/70">Web, CRM y automatización</span>
              </p>
            </FadeIn>

            <FadeIn immediate delay={0.12}>
              <h1 className="font-display font-extrabold text-[clamp(2.2rem,4.4vw,3.85rem)] leading-[1.03] tracking-[-0.03em] text-[#071C2C] mb-6">
                Convierte tu sitio web en un{' '}
                <span className="text-[#FF5500] relative inline-block">
                  sistema de inscripción
                  <span
                    aria-hidden="true"
                    className="block h-[5px] bg-[#FFC107] rounded-full mt-1"
                  />
                </span>{' '}
                para tu academia
              </h1>
            </FadeIn>

            <FadeIn immediate delay={0.22}>
              <p className="text-base md:text-lg text-[#071C2C]/80 mb-8 leading-relaxed max-w-xl font-medium">
                Ayudamos a academias a convertir visitantes del sitio web y consultas por WhatsApp en alumnos inscritos usando páginas web, CRM, formularios, chat y automatización.
              </p>
            </FadeIn>

            <FadeIn immediate delay={0.32} className="flex flex-col sm:flex-row gap-3.5 sm:gap-4">
              <Button href="#contacto" variant="primary">
                <span>Solicita una consulta gratis</span>
                <ArrowRight size={18} strokeWidth={2.6} />
              </Button>
              <Button href="#servicios" variant="outline">
                Ver servicios
              </Button>
            </FadeIn>

            <FadeIn
              immediate
              delay={0.42}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#071C2C] font-semibold"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={18} className="text-[#007D8C]" strokeWidth={2.6} />
                <span>Sin compromiso</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={18} className="text-[#FF5500]" strokeWidth={2.6} />
                <span>Resultados medibles</span>
              </div>
            </FadeIn>
          </div>

          {/* Right: Multi-Layered Animated London Scene using Custom Transparent PNG Assets */}
          <div className="lg:col-span-7 relative">
            <FadeIn immediate delay={0.2} direction="left" className="relative">
              <div className="relative rounded-2xl lg:rounded-3xl border-[3px] border-[#071C2C] shadow-[10px_10px_0_#071C2C] lg:shadow-[12px_12px_0_#071C2C] overflow-hidden bg-[#A8D8CC] aspect-[16/11] sm:aspect-[16/11.5]">
                {/* Layer 2: Geometric Poster Backdrop Shapes & Rising Sun */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    transform: `translate3d(${x * 10}px, ${y * 7}px, 0)`,
                    transition: 'transform 260ms ease-out',
                  }}
                >
                  <div className="absolute top-0 right-0 w-[30%] h-[60%] bg-[#09B5BD]" />
                  <div className="absolute top-[22%] right-0 w-[20%] h-[42%] bg-[#FF3975]" />
                  <div className="absolute top-[10%] left-[4%] w-[24%] h-[46%] bg-[#FFC107]/30" />
                  <GeoCircle
                    color="#FFC107"
                    animation="sun-rise"
                    className="absolute top-[10%] left-[27%] w-[44%] aspect-square"
                  />
                  <GeoCircle
                    color="#09B5BD"
                    animation="breathe"
                    delay="1.4s"
                    opacity={0.55}
                    className="absolute top-[24%] left-[12%] w-[22%] aspect-square"
                  />
                  <GeoCircle
                    color="#FF3975"
                    animation="orbit"
                    className="absolute top-[14%] right-[22%] w-5 h-5"
                  />
                </div>

                {/* Layer 3: Independently Drifting Clouds */}
                <DriftingCloud
                  size="small"
                  className="absolute top-[12%] left-[54%] w-24 sm:w-28 z-10"
                  duration="22s"
                />
                <DriftingCloud
                  size="small"
                  reverse
                  className="absolute top-[24%] left-[8%] w-20 sm:w-24 z-10 opacity-95"
                  duration="27s"
                  delay="2s"
                />
                <DriftingCloud
                  size="large"
                  className="absolute bottom-[30%] -right-4 w-36 sm:w-44 z-10 opacity-90"
                  duration="26s"
                />

                {/* Layer 4: Independently Flying Transparent PNG Birds */}
                <FlyingBird
                  color="orange"
                  direction="ltr"
                  duration="19s"
                  className="absolute top-[16%] left-0 w-10 sm:w-12 z-10"
                />
                <FlyingBird
                  color="pink"
                  direction="rtl"
                  duration="23s"
                  delay="5s"
                  className="absolute top-[29%] right-0 w-9 sm:w-11 z-10"
                />
                <FlyingBird
                  color="teal"
                  direction="ltr"
                  duration="25s"
                  delay="10s"
                  className="absolute top-[11%] left-0 w-8 sm:w-10 z-10"
                />

                {/* Layer 5: Floating Graduation Cap Decorative Asset */}
                <FloatingEduAsset
                  asset="graduationCap"
                  alt=""
                  className="hidden sm:block absolute top-3 right-3 w-14 lg:w-16 z-20 pointer-events-none"
                  duration="7.5s"
                />

                {/* Layer 6: London Skyline Transparent PNG (Opposite Subtle Parallax) */}
                <div
                  className="absolute inset-x-0 bottom-0 z-10 pointer-events-none"
                  style={{
                    transform: `translate3d(${x * -7}px, ${y * -3}px, 0)`,
                    transition: 'transform 240ms ease-out',
                  }}
                >
                  <img
                    src={POP_ASSETS.londonSkyline}
                    alt="Ilustración geométrica de Londres con el Big Ben, Parlamento y puente"
                    className="w-full h-auto block select-none"
                    draggable={false}
                  />
                </div>

                {/* Layer 7: Bottom Road / River Base Trim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-3 bg-[#071C2C] z-20"
                />

                {/* Layer 8: Independently Animated London Bus PNG Traveling Horizontally */}
                <div className="absolute inset-x-0 bottom-[2.2%] z-20 overflow-hidden pointer-events-none">
                  <div className="w-[27%] sm:w-[25%] min-w-[110px] max-w-[165px] animate-bus-hero-cruise">
                    <img
                      src={POP_ASSETS.londonBus}
                      alt="Autobús rojo de Londres recorriendo la escena"
                      className="w-full h-auto block select-none drop-shadow-[3px_3px_0_rgba(7,28,44,0.3)]"
                      style={{
                        // Cleanly hide the tiny stray yellow sliver on the top-left curved edge
                        clipPath: 'polygon(14% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 18%, 14% 10%)',
                      }}
                      draggable={false}
                    />
                  </div>
                </div>

                {/* Layer 9: Floating Interactive Registration Dashboard */}
                <div className="hidden sm:block absolute top-[12%] left-[4%] lg:top-[14%] lg:left-[4%] w-[52%] max-w-[330px] z-30">
                  <HeroDashboard parallaxX={x} parallaxY={y} />
                </div>
              </div>

              {/* Mobile Stacked Dashboard below Skyline */}
              <div className="sm:hidden mt-6">
                <HeroDashboard />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

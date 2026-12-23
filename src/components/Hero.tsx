import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { Button } from './ui/Button';
import { HeroDashboard } from './illustrations/HeroDashboard';
import { GeoCircle } from './illustrations/PopPrimitives';
import { POP_ASSETS, DriftingCloud, FlyingBird, FloatingEduAsset } from './illustrations/PopAssets';
import { useMouseParallax } from '../hooks/useMouseParallax';

export function Hero() {
  const { x, y } = useMouseParallax();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const sunParallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const skylineParallaxY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const dashboardParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative pt-24 md:pt-28 lg:pt-32 min-h-[700px] lg:min-h-[780px] flex flex-col justify-between overflow-hidden bg-[#FFF5E5]"
    >
      {/* Layer 1: Open Continuous Poster Background Geometry */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Right-side open sky color block */}
        <motion.div
          initial={{ x: 40, opacity: 1 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block absolute top-0 right-0 w-[56%] h-full bg-[#A8D8CC]"
        />
        <motion.div
          initial={{ y: -24, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block absolute top-0 right-0 w-[18%] h-[58%] bg-[#09B5BD] animate-block-shift-alt"
        />
        <div className="hidden lg:block absolute top-[26%] right-[4%] w-[16%] h-[38%] bg-[#FF3975] animate-block-shift" />

        {/* Subtle warm-cream left-side geometric accent */}
        <div className="hidden md:block absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[#FFC107]/45 animate-breathe" />

        {/* Giant Golden Sun behind the London Skyline with Scroll + Mouse Parallax */}
        <motion.div
          style={{ y: sunParallaxY }}
          className="hidden sm:block absolute top-[12%] right-[12%] lg:top-[8%] lg:right-[14%] w-[340px] md:w-[430px] lg:w-[540px] xl:w-[600px] aspect-square z-0"
        >
          <div
            className="w-full h-full"
            style={{
              transform: `translate3d(${x * 16}px, ${y * 12}px, 0)`,
              transition: 'transform 280ms ease-out',
            }}
          >
            <GeoCircle color="#FFC107" animation="sun-rise" className="w-full h-full" />
          </div>
        </motion.div>

        {/* Overlapping translucent circle creating rich emerald intersection with yellow sun */}
        <div
          className="hidden md:block absolute top-[26%] right-[36%] lg:right-[39%] w-44 lg:w-56 aspect-square rounded-full bg-[#09B5BD]/55 mix-blend-multiply animate-breathe z-0"
          style={{
            animationDelay: '1.8s',
            transform: `translate3d(${x * 12}px, ${y * 10}px, 0)`,
            transition: 'transform 300ms ease-out',
          }}
        />
        {/* Rotating semicircle accent */}
        <div className="hidden lg:block absolute top-[16%] right-[2%] w-40 h-20 rounded-t-full bg-[#FFC107]/90 animate-semi-rock z-0" />
        {/* Orbiting small pop circle */}
        <GeoCircle
          color="#FF3975"
          animation="orbit"
          className="hidden md:block absolute bottom-32 left-[40%] w-12 h-12 z-0"
          opacity={0.9}
        />
        <GeoCircle
          color="#FF5500"
          animation="orbit-reverse"
          delay="1.2s"
          className="hidden lg:block absolute top-[14%] left-[44%] w-7 h-7 z-0"
        />
      </div>

      {/* Layer 2: Drifting Clouds & Curved-Path Birds across the full open sky */}
      <DriftingCloud
        size="small"
        className="hidden sm:block absolute top-[15%] right-[16%] w-28 lg:w-32 z-10"
        duration="22s"
      />
      <DriftingCloud
        size="small"
        reverse
        className="hidden lg:block absolute top-[28%] left-[42%] w-24 z-10 opacity-95"
        duration="29s"
        delay="2s"
      />
      <DriftingCloud
        size="large"
        className="hidden md:block absolute bottom-[12%] right-[4%] w-44 lg:w-52 z-0 opacity-90"
        duration="27s"
      />
      <FlyingBird
        color="orange"
        direction="ltr"
        duration="20s"
        className="absolute top-[16%] left-[8%] w-10 lg:w-12 z-10"
      />
      <FlyingBird
        color="pink"
        direction="rtl"
        duration="24s"
        delay="5s"
        className="hidden sm:block absolute top-[26%] right-[6%] w-10 lg:w-12 z-10"
      />
      <FlyingBird
        color="teal"
        direction="ltr"
        duration="26s"
        delay="11s"
        className="hidden lg:block absolute top-[11%] left-[20%] w-9 z-10"
      />

      {/* Layer 3: Foreground Copy & Floating Dashboard */}
      <div className="container mx-auto px-6 max-w-7xl relative z-20 pt-2 pb-12 sm:pb-24 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left: High-Impact Headline & CTAs */}
          <div className="lg:col-span-5 max-w-2xl">
            <FadeIn immediate delay={0.05} direction="down">
              <p className="font-display font-bold text-sm text-[#007D8C] mb-4 flex items-center gap-2">
                <span>Especialistas en academias</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#071C2C]/80">Web, CRM y automatización</span>
              </p>
            </FadeIn>

            <FadeIn immediate delay={0.12}>
              <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.6vw,4.15rem)] leading-[1.02] tracking-[-0.032em] text-[#071C2C] mb-6">
                Convierte tu sitio web en un{' '}
                <span className="text-[#FF5500] relative inline-block">
                  sistema de inscripción
                  <span
                    aria-hidden="true"
                    className="block h-[6px] bg-[#FFC107] rounded-full mt-1"
                  />
                </span>{' '}
                para tu academia
              </h1>
            </FadeIn>

            <FadeIn immediate delay={0.22}>
              <p className="text-base md:text-lg text-[#071C2C]/85 mb-8 leading-relaxed max-w-xl font-medium">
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

          {/* Right: Open Floating Dashboard Directly Over the London Cityscape (No outer box!) */}
          <div className="lg:col-span-7 relative flex flex-col items-center lg:items-start lg:pl-6 xl:pl-10 lg:-mt-16">
            <motion.div
              style={{ y: dashboardParallaxY }}
              className="relative z-30 w-full max-w-[350px] sm:max-w-[380px]"
            >
              <FadeIn immediate delay={0.22} direction="left">
                <HeroDashboard parallaxX={x} parallaxY={y} />
              </FadeIn>
            </motion.div>

            {/* Floating graduation cap accent */}
            <FloatingEduAsset
              asset="graduationCap"
              alt=""
              className="hidden sm:block absolute -top-10 right-4 lg:right-2 xl:right-8 w-16 lg:w-20 z-20 pointer-events-none"
              duration="7.5s"
            />
          </div>
        </div>
      </div>

      {/* Layer 4: Enlarged Open London Skyline PNG integrated straight into the bottom edge */}
      <motion.div
        style={{ y: skylineParallaxY }}
        className="relative sm:absolute sm:inset-x-auto sm:right-0 lg:right-[-2%] bottom-3 z-10 pointer-events-none w-full sm:w-[74%] lg:w-[60%] xl:w-[58%] max-w-[920px] -mt-6 sm:mt-0"
      >
        <div
          style={{
            transform: `translate3d(${x * -8}px, ${y * -3}px, 0)`,
            transition: 'transform 260ms ease-out',
          }}
        >
          {/* Mobile Golden Sun tucked directly behind London */}
          <div className="sm:hidden absolute bottom-[18%] left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-[#FFC107] -z-10 animate-sun-rise" />
          <img
            src={POP_ASSETS.londonSkyline}
            alt="Ilustración geométrica de Londres con el Big Ben, Parlamento y puente"
            className="w-full h-auto block select-none"
            draggable={false}
          />
        </div>
      </motion.div>

      {/* Layer 5: Independently Animated London Bus cruising across the ENTIRE bottom road */}
      <div className="absolute inset-x-0 bottom-3 z-20 overflow-hidden pointer-events-none">
        <div className="w-[140px] sm:w-[175px] lg:w-[205px] animate-bus-hero-cruise">
          <img
            src={POP_ASSETS.londonBus}
            alt="Autobús rojo de Londres recorriendo la escena"
            className="w-full h-auto block select-none drop-shadow-[4px_4px_0_rgba(7,28,44,0.28)]"
            style={{
              clipPath: 'polygon(14% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 18%, 14% 10%)',
            }}
            draggable={false}
          />
        </div>
      </div>

      {/* Layer 6: Creative Stepped Bauhaus Transition Band flowing into Problem section */}
      <div aria-hidden="true" className="relative z-30 h-4 w-full flex">
        <div className="w-[22%] bg-[#FF5500]" />
        <div className="w-[18%] bg-[#FFC107]" />
        <div className="w-[34%] bg-[#09B5BD]" />
        <div className="w-[26%] bg-[#071C2C]" />
      </div>
    </section>
  );
}

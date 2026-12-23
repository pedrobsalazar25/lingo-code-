import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Button } from './ui/Button';
import { CitySkylineCluster } from './illustrations/Landmarks';
import { GeoCircle } from './illustrations/PopPrimitives';
import { DriftingCloud, FlyingBird, FloatingEduAsset } from './illustrations/PopAssets';

export function CTA() {
  return (
    <section className="py-20 md:py-28 bg-[#FF5500] relative overflow-hidden">
      {/* Bold geometric poster blocks & overlapping translucent circles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hidden md:block absolute top-0 right-0 w-[26%] h-full bg-[#FF3975] animate-block-shift-alt" />
        <div className="hidden md:block absolute top-0 left-0 w-[18%] h-[46%] bg-[#FFC107] animate-block-shift" />
        <GeoCircle
          color="#FFC107"
          animation="breathe"
          className="absolute -bottom-24 left-[28%] w-60 h-60"
          opacity={0.4}
        />
        <GeoCircle
          color="#FFF5E5"
          animation="orbit"
          className="hidden lg:block absolute top-14 right-[28%] w-11 h-11"
          opacity={0.8}
        />
        <div className="hidden md:block absolute -bottom-10 right-[36%] w-44 h-20 rounded-t-full bg-[#FFF5E5]" />
      </div>

      {/* Independent clouds, bird & custom educational PNGs */}
      <DriftingCloud
        size="small"
        className="hidden md:block absolute top-10 left-[22%] w-24 z-0 opacity-90"
        duration="26s"
      />
      <FlyingBird
        color="teal"
        direction="ltr"
        duration="20s"
        className="hidden md:block absolute top-16 left-0 w-10 z-0"
      />
      <FloatingEduAsset
        asset="books"
        alt="Libros de la academia"
        className="hidden md:block absolute top-12 left-8 lg:left-16 w-24 lg:w-28 z-10 pointer-events-none"
        duration="7.5s"
      />
      <FloatingEduAsset
        asset="graduationCap"
        alt="Birrete educativo"
        className="hidden md:block absolute top-12 right-8 lg:right-16 w-20 lg:w-24 z-10 pointer-events-none"
        variant="alt"
        delay="1.4s"
      />

      {/* Left & Right city skylines */}
      <div aria-hidden="true" className="hidden md:block absolute bottom-0 left-0 w-44 lg:w-56 z-0">
        <CitySkylineCluster palette={['#071C2C', '#FFC107', '#071C2C', '#FF3975', '#071C2C']} />
      </div>
      <div aria-hidden="true" className="hidden md:block absolute bottom-0 right-0 w-44 lg:w-56 z-0">
        <CitySkylineCluster flip palette={['#071C2C', '#09B5BD', '#071C2C', '#FFC107', '#071C2C']} />
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <FadeIn>
          <h2 className="font-display font-extrabold text-[clamp(2.15rem,4.6vw,3.6rem)] leading-[1.04] tracking-[-0.028em] text-white mb-6 drop-shadow-[3px_3px_0_#071C2C]">
            ¿Quieres convertir tu academia en un sistema de inscripción?
          </h2>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="text-lg md:text-xl text-[#FFF5E5] mb-10 leading-relaxed max-w-2xl mx-auto font-semibold">
            Agenda una consulta gratuita y revisamos qué necesita tu academia para captar, organizar y convertir más interesados.
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
          <div className="inline-block animate-cta-nudge hover:animate-none">
            <Button href="#contacto" variant="cream" className="text-base md:text-lg px-8 py-4">
              Solicita una consulta gratis, sin compromiso
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

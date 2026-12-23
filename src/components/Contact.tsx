import React from 'react';
import { PhoneCall } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { CitySkylineCluster } from './illustrations/Landmarks';
import { GeoCircle } from './illustrations/PopPrimitives';
import { DriftingCloud, FlyingBird } from './illustrations/PopAssets';

const WhatsAppGlyph = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.81 11.81 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z" />
  </svg>
);

export function Contact() {
  return (
    <section
      id="contacto"
      className="py-20 md:py-28 relative overflow-hidden bg-[#FFF5E5]"
    >
      {/* Decorative circles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <GeoCircle
          color="#09B5BD"
          animation="sun-rise"
          className="hidden md:block absolute -left-24 bottom-0 w-72 h-72"
          opacity={0.75}
        />
        <GeoCircle
          color="#FFC107"
          animation="sun-rise"
          delay="2s"
          className="hidden md:block absolute -right-24 bottom-0 w-72 h-72"
          opacity={0.85}
        />
        <div className="hidden lg:block absolute top-14 left-[28%] w-24 h-24 rounded-full bg-[#FF3975]/20 mix-blend-multiply animate-breathe" />
      </div>

      {/* Independently drifting custom PNG clouds & curved-path flying birds */}
      <DriftingCloud
        size="small"
        className="hidden lg:block absolute top-14 left-16 w-28 z-0"
        duration="26s"
      />
      <DriftingCloud
        size="small"
        reverse
        className="hidden lg:block absolute top-12 right-16 w-24 z-0"
        duration="29s"
      />
      <DriftingCloud
        size="large"
        className="hidden md:block absolute bottom-0 left-[22%] w-40 z-0 opacity-90"
        duration="31s"
      />
      <FlyingBird
        color="orange"
        direction="ltr"
        duration="22s"
        className="hidden md:block absolute top-20 left-0 w-10 z-0"
      />
      <FlyingBird
        color="pink"
        direction="rtl"
        duration="25s"
        delay="9s"
        className="hidden lg:block absolute top-24 right-0 w-9 z-0"
      />

      {/* Left & Right city skylines framing the contact cards */}
      <div aria-hidden="true" className="hidden lg:block absolute bottom-0 left-0 w-56 z-0">
        <CitySkylineCluster palette={['#071C2C', '#09B5BD', '#FF5500', '#FFC107', '#071C2C']} />
      </div>
      <div aria-hidden="true" className="hidden lg:block absolute bottom-0 right-0 w-56 z-0">
        <CitySkylineCluster flip palette={['#071C2C', '#FF3975', '#FF5500', '#09B5BD', '#071C2C']} />
      </div>

      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10 pb-8 md:pb-4">
        <FadeIn>
          <h2 className="font-display font-extrabold text-[clamp(2.15rem,3.9vw,3.3rem)] leading-[1.06] tracking-[-0.028em] text-[#071C2C] mb-4">
            Hablemos
          </h2>
          <p className="text-base md:text-lg text-[#071C2C]/85 mb-12 max-w-xl mx-auto font-medium">
            Estamos listos para ayudarte a digitalizar y automatizar tu academia. Escríbenos por WhatsApp para una respuesta rápida.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-7">
          <FadeIn delay={0.15} direction="up">
            <a
              href="https://wa.me/34604065849"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-8 rounded-3xl border-[3px] border-[#071C2C] shadow-[8px_8px_0_#09B5BD] hover:-translate-x-1 hover:-translate-y-1.5 hover:shadow-[12px_12px_0_#09B5BD] transition-all duration-200 flex flex-col items-center justify-center gap-4 group h-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#25D366] border-[2.5px] border-[#071C2C] flex items-center justify-center text-[#071C2C] group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-200">
                <WhatsAppGlyph />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-[#071C2C] mb-1">
                  WhatsApp Principal
                </h3>
                <p className="text-[#071C2C]/75 text-sm font-medium">Respuesta rápida</p>
                <p className="text-2xl font-display font-extrabold text-[#FF5500] mt-2 tabular-nums">
                  +34 604 065 849
                </p>
              </div>
            </a>
          </FadeIn>

          <FadeIn delay={0.25} direction="up">
            <a
              href="tel:+584249686441"
              className="bg-white p-8 rounded-3xl border-[3px] border-[#071C2C] shadow-[8px_8px_0_#FFC107] hover:-translate-x-1 hover:-translate-y-1.5 hover:shadow-[12px_12px_0_#FFC107] transition-all duration-200 flex flex-col items-center justify-center gap-4 group h-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#A8D8CC] border-[2.5px] border-[#071C2C] flex items-center justify-center text-[#071C2C] group-hover:rotate-6 group-hover:scale-110 transition-transform duration-200">
                <PhoneCall size={30} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-[#071C2C] mb-1">
                  Llamadas
                </h3>
                <p className="text-[#071C2C]/75 text-sm font-medium">Soporte y consultas</p>
                <p className="text-2xl font-display font-extrabold text-[#FF5500] mt-2 tabular-nums">
                  +58 424 968 6441
                </p>
              </div>
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

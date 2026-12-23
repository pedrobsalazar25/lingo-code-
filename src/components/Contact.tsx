import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { MessageCircle, PhoneCall } from 'lucide-react';

export function Contact() {
  return (
    <section id="contacto" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Hablemos
          </h2>
          <p className="text-lg text-slate-600 mb-12">
            Estamos listos para ayudarte a digitalizar y automatizar tu academia. Escríbenos por WhatsApp para una respuesta rápida.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          <FadeIn delay={0.2} direction="up">
            <a 
              href="https://wa.me/34604065849" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white/50 backdrop-blur-md p-8 rounded-3xl border border-brand-orange/30 shadow-[0_8px_32px_rgba(221,130,57,0.1)] flex flex-col items-center justify-center gap-4 hover:-translate-y-1 hover:bg-white/70 transition-all group"
            >
              <div className="bg-green-100 p-4 rounded-full text-green-600 group-hover:scale-110 transition-transform">
                <MessageCircle size={32} />
              </div>
              <div>
                <h3 className="font-bold text-xl text-slate-800 mb-1">WhatsApp Principal</h3>
                <p className="text-slate-500 text-sm">Respuesta rápida</p>
                <p className="text-2xl font-display font-bold text-brand-orange mt-2">+34 604 065 849</p>
              </div>
            </a>
          </FadeIn>

          <FadeIn delay={0.3} direction="up">
            <a 
              href="tel:+584249686441"
              className="bg-white/50 backdrop-blur-md p-8 rounded-3xl border border-brand-darkblue/10 shadow-[0_8px_32px_rgba(29,69,105,0.05)] flex flex-col items-center justify-center gap-4 hover:-translate-y-1 hover:bg-white/70 transition-all group"
            >
              <div className="bg-brand-lightblue-light p-4 rounded-full text-brand-lightblue group-hover:scale-110 transition-transform">
                <PhoneCall size={32} />
              </div>
              <div>
                <h3 className="font-bold text-xl text-slate-800 mb-1">Llamadas</h3>
                <p className="text-slate-500 text-sm">Soporte y consultas</p>
                <p className="text-2xl font-display font-bold text-brand-darkblue mt-2">+58 424 968 6441</p>
              </div>
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Code2 } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hidden md:block bg-brand-darkblue/95 backdrop-blur-3xl pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-brand-lightblue/10 rounded-full blur-[100px] mix-blend-screen"></div>
        <div className="absolute bottom-[-50%] left-[-10%] w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[100px] mix-blend-screen"></div>
      </div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
          
          <div className="text-center md:text-left max-w-xs">
            <a href="#" className="flex items-center justify-center md:justify-start mb-4">
              <div className="bg-white p-3 rounded-2xl w-fit">
                <img src="/logo.png" alt="Lingo Code" className="h-8 w-auto" />
              </div>
            </a>
            <p className="text-blue-200 text-sm leading-relaxed">
              Soluciones digitales y automatización para academias.
            </p>
          </div>

          <div className="text-center md:text-right">
            <h4 className="text-white font-bold mb-4">Enlaces Rápidos</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#inicio" className="text-blue-200 hover:text-brand-orange transition-colors text-sm">Inicio</a></li>
              <li><a href="#servicios" className="text-blue-200 hover:text-brand-orange transition-colors text-sm">Servicios</a></li>
              <li><a href="#planes" className="text-blue-200 hover:text-brand-orange transition-colors text-sm">Planes</a></li>
              <li><a href="#contacto" className="text-blue-200 hover:text-brand-orange transition-colors text-sm">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-blue-300">
          <p>© {currentYear} Lingo Code. Todos los derechos reservados.</p>
          <p>Diseñado para academias que quieren crecer.</p>
        </div>
      </div>
    </footer>
  );
}

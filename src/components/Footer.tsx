import React from 'react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hidden md:block bg-[#071C2C] text-[#FFF5E5] pt-14 pb-8 border-t-[3px] border-[#071C2C] relative overflow-hidden">
      {/* Subtle geometric color accent bar */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-2 flex pointer-events-none">
        <div className="w-1/4 bg-[#09B5BD]" />
        <div className="w-1/4 bg-[#FFC107]" />
        <div className="w-1/4 bg-[#FF3975]" />
        <div className="w-1/4 bg-[#FF5500]" />
      </div>

      {/* Subtle geometric skyline strip with blinking windows */}
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        className="w-full h-14 absolute bottom-0 left-0 opacity-25 pointer-events-none"
      >
        <rect x="40" y="20" width="46" height="40" fill="#09B5BD" />
        <rect x="52" y="28" width="6" height="8" fill="#FFC107" className="animate-window-glow" />
        <rect x="92" y="6" width="52" height="54" fill="#007D8C" />
        <rect x="108" y="18" width="7" height="9" fill="#FFF5E5" className="animate-window-glow" style={{ animationDelay: '1.4s' }} />
        <rect x="150" y="26" width="60" height="34" fill="#FF3975" />
        <rect x="980" y="16" width="54" height="44" fill="#FF5500" />
        <rect x="994" y="26" width="7" height="8" fill="#FFC107" className="animate-window-glow" style={{ animationDelay: '0.8s' }} />
        <rect x="1040" y="28" width="48" height="32" fill="#09B5BD" />
        <rect x="1096" y="8" width="62" height="52" fill="#FFC107" />
        <rect x="1116" y="20" width="8" height="9" fill="#071C2C" className="animate-window-glow" style={{ animationDelay: '2.2s' }} />
      </svg>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-10">
          <div className="text-center md:text-left max-w-xs">
            <a href="#inicio" className="inline-flex items-center mb-4">
              <div className="bg-[#FFF5E5] border-2 border-[#FFC107] p-2.5 rounded-xl">
                <img src="/logo.png" alt="Lingo Code" className="h-8 w-auto" />
              </div>
            </a>
            <p className="text-[#A8D8CC] text-sm leading-relaxed font-medium">
              Soluciones digitales y automatización para academias.
            </p>
          </div>

          <div className="text-center md:text-right">
            <h4 className="font-display font-bold text-[#FFC107] mb-3 text-sm">Enlaces rápidos</h4>
            <ul className="flex flex-wrap justify-center md:justify-end gap-5">
              <li>
                <a href="#inicio" className="text-[#FFF5E5] hover:text-[#FFC107] transition-colors text-sm font-medium">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="text-[#FFF5E5] hover:text-[#FFC107] transition-colors text-sm font-medium">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#planes" className="text-[#FFF5E5] hover:text-[#FFC107] transition-colors text-sm font-medium">
                  Planes
                </a>
              </li>
              <li>
                <a href="#proceso" className="text-[#FFF5E5] hover:text-[#FFC107] transition-colors text-sm font-medium">
                  Automatización
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-[#FFF5E5] hover:text-[#FFC107] transition-colors text-sm font-medium">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#FFF5E5]/15 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A8D8CC]">
          <p>© {currentYear} Lingo Code. Todos los derechos reservados.</p>
          <p>Diseñado para academias que quieren crecer.</p>
        </div>
      </div>
    </footer>
  );
}

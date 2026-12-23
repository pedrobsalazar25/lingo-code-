import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Planes', href: '#planes' },
    { name: 'Automatización', href: '#proceso' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FFF5E5]/95 border-b-[3px] border-[#071C2C] py-2.5'
          : 'bg-[#FFF5E5] border-b-[2px] border-[#071C2C]/10 py-3.5'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand logo */}
          <a
            href="#inicio"
            className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] rounded-lg"
            aria-label="Lingo Code Inicio"
          >
            <img src="/logo.png" alt="Lingo Code" className="h-10 md:h-11 w-auto" />
          </a>

          {/* Zone 2: 5 clean single-line nav links with animated underlines */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative font-display font-semibold text-sm text-[#071C2C] hover:text-[#FF5500] transition-colors whitespace-nowrap shrink-0 group py-1"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 h-[3px] w-full bg-[#FF5500] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <Button href="#contacto" variant="primary" className="!py-2 !px-5 !text-sm">
              Consulta Gratis
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden w-11 h-11 rounded-xl border-[2.5px] border-[#071C2C] bg-[#FFC107] text-[#071C2C] flex items-center justify-center shadow-[3px_3px_0_#071C2C] cursor-pointer shrink-0"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#FFF5E5] border-y-[3px] border-[#071C2C] px-6 py-5 flex flex-col gap-4 shadow-[0_8px_0_rgba(7,28,44,0.12)]">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block py-2 font-display font-bold text-lg text-[#071C2C] hover:text-[#FF5500] border-b-2 border-[#071C2C]/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <Button
              href="#contacto"
              variant="primary"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Consulta Gratis
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

import React from 'react';
import { Home, Grid, CreditCard, PhoneCall } from 'lucide-react';

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.81 11.81 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z" />
  </svg>
);

export function BottomNav() {
  const navItems = [
    { name: 'Inicio', href: '#inicio', icon: <Home size={20} strokeWidth={2.5} /> },
    { name: 'Servicios', href: '#servicios', icon: <Grid size={20} strokeWidth={2.5} /> },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/34604065849',
      icon: <WhatsAppIcon size={30} />,
      primary: true,
      external: true,
    },
    { name: 'Planes', href: '#planes', icon: <CreditCard size={20} strokeWidth={2.5} /> },
    { name: 'Contacto', href: '#contacto', icon: <PhoneCall size={20} strokeWidth={2.5} /> },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-50 px-4 pb-4 pointer-events-none">
      <nav
        aria-label="Navegación móvil"
        className="bg-[#FFF5E5] border-[3px] border-[#071C2C] shadow-[6px_6px_0_#071C2C] rounded-3xl mx-auto max-w-[400px] flex items-center justify-between px-2 py-1.5 pointer-events-auto relative"
      >
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            aria-label={item.name}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className={`flex flex-col items-center justify-center transition-all ${
              item.primary
                ? 'bg-[#25D366] text-white shadow-[0_0_22px_rgba(37,211,102,0.75)] hover:shadow-[0_0_30px_rgba(37,211,102,0.95)] -translate-y-5 rounded-full p-3.5 border-[3.5px] border-[#071C2C] relative z-10 w-16 h-16 animate-pulse hover:animate-none'
                : 'text-[#071C2C] hover:bg-[#FFC107] p-2 rounded-2xl w-14'
            }`}
          >
            {item.icon}
            {!item.primary && (
              <span className="text-[10px] font-display font-bold mt-0.5 w-full text-center truncate">
                {item.name}
              </span>
            )}
          </a>
        ))}
      </nav>
    </div>
  );
}

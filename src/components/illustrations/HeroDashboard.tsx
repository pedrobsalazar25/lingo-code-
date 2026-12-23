import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, MessageCircle, CalendarCheck, CheckCircle2, Users } from 'lucide-react';

const NOTIFICATIONS = [
  { name: 'Sofía M.', action: 'Nueva consulta por WhatsApp', color: '#09B5BD' },
  { name: 'Mateo R.', action: 'Clase de prueba agendada', color: '#FFC107' },
  { name: 'Valentina G.', action: 'Alumno inscrito en Inglés B1', color: '#FF5500' },
];

export function HeroDashboard({
  parallaxX = 0,
  parallaxY = 0,
}: {
  parallaxX?: number;
  parallaxY?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % NOTIFICATIONS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const current = NOTIFICATIONS[activeIndex];
  const bars = [
    { height: 42, color: '#A8D8CC', label: 'Web' },
    { height: 68, color: '#FFC107', label: 'WA' },
    { height: 54, color: '#09B5BD', label: 'CRM' },
    { height: 88, color: '#FF5500', label: 'Insc.' },
  ];

  return (
    <div
      className="relative w-full max-w-[330px] sm:max-w-[360px] mx-auto"
      style={{
        transform: `translate3d(${parallaxX * -12}px, ${parallaxY * -10}px, 0) rotate(-2deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Main illustrated registration dashboard frame */}
      <div className="rounded-2xl bg-[#FFF5E5] border-[3px] border-[#071C2C] shadow-[8px_8px_0_#071C2C] overflow-hidden">
        {/* Top browser bar */}
        <div className="bg-[#071C2C] px-3.5 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF3975]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFC107]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#09B5BD]" />
          </div>
          <span className="text-[11px] font-display font-bold text-[#FFF5E5] tracking-wide">
            Panel de Inscripción
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#A8D8CC]" />
        </div>

        {/* Body split: CRM sidebar + visual widgets */}
        <div className="grid grid-cols-12 min-h-[175px]">
          {/* Deep teal CRM rail */}
          <div className="col-span-4 bg-[#007D8C] p-3 flex flex-col gap-2.5 border-r-[2.5px] border-[#071C2C]">
            <div className="bg-[#FFF5E5] border-2 border-[#071C2C] rounded-lg p-1.5 text-center">
              <div className="text-[10px] font-bold text-[#071C2C] leading-none">Leads</div>
              <div className="text-lg font-display font-extrabold text-[#FF5500] tabular-nums leading-tight mt-0.5">
                {12 + activeIndex * 2}
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#FFF5E5]">
                <MessageCircle size={12} className="shrink-0 text-[#FFC107]" />
                <div className="h-2 flex-1 rounded bg-[#FFF5E5]/75" />
              </div>
              <div className="flex items-center gap-1.5 text-[#FFF5E5]">
                <CalendarCheck size={12} className="shrink-0 text-[#A8D8CC]" />
                <div className="h-2 w-4/5 rounded bg-[#FFF5E5]/60" />
              </div>
              <div className="flex items-center gap-1.5 text-[#FFF5E5]">
                <Users size={12} className="shrink-0 text-[#FF3975]" />
                <div className="h-2 w-3/4 rounded bg-[#FFF5E5]/55" />
              </div>
            </div>
            <div className="mt-auto bg-[#071C2C] text-[#FFC107] text-[10px] font-bold px-2 py-1 rounded text-center">
              CRM activo
            </div>
          </div>

          {/* Right analytics area */}
          <div className="col-span-8 p-3.5 bg-[#FFF5E5] flex flex-col justify-between gap-3">
            {/* Academy emblem banner */}
            <div className="flex items-center gap-2.5">
              <div className="w-12 h-11 rounded-xl bg-[#FFC107] border-2 border-[#071C2C] flex items-center justify-center shrink-0">
                <GraduationCap size={24} className="text-[#071C2C]" strokeWidth={2.5} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-display font-bold text-[#071C2C] leading-tight">
                  Matrículas en orden
                </p>
                <p className="text-[11px] text-[#071C2C]/70 leading-tight mt-0.5">
                  Web · WhatsApp · CRM
                </p>
              </div>
            </div>

            {/* Animated bar chart */}
            <div className="bg-white border-2 border-[#071C2C] rounded-xl p-2.5">
              <div className="flex items-end justify-between gap-2 h-16">
                {bars.map((bar, idx) => (
                  <div key={bar.label} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <motion.div
                      initial={{ scaleY: 0.25 }}
                      animate={{
                        scaleY: idx === (activeIndex % 4) ? 1 : bar.height / 100,
                      }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full rounded-t-md border-2 border-[#071C2C] origin-bottom h-full"
                      style={{ backgroundColor: bar.color }}
                    />
                    <span className="text-[9px] font-bold text-[#071C2C] leading-none">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating animated registration notification toast */}
      <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-10 z-20 w-full sm:w-[245px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border-[2.5px] border-[#071C2C] shadow-[4px_4px_0_#FF5500] rounded-xl px-3.5 py-2.5 flex items-center gap-2.5"
          >
            <span
              className="w-8 h-8 rounded-lg border-2 border-[#071C2C] flex items-center justify-center shrink-0 text-[#071C2C]"
              style={{ backgroundColor: current.color }}
            >
              <CheckCircle2 size={16} strokeWidth={2.6} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-display font-bold text-[#071C2C] truncate leading-tight">
                {current.name}
              </p>
              <p className="text-[11px] text-[#071C2C]/75 truncate leading-tight mt-0.5">
                {current.action}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating WhatsApp indicator bubble */}
      <div
        className="hidden sm:flex items-center gap-1.5 absolute -top-5 -right-5 bg-[#25D366] text-[#071C2C] border-[2.5px] border-[#071C2C] shadow-[3px_3px_0_#071C2C] rounded-full px-3 py-1.5 text-xs font-display font-bold animate-float"
        style={{ animationDelay: '0.8s' }}
      >
        <MessageCircle size={14} strokeWidth={2.6} />
        <span>WhatsApp</span>
      </div>
    </div>
  );
}

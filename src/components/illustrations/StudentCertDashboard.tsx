import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CheckCircle2, ClipboardCheck, User, Sparkles } from 'lucide-react';
import { POP_ASSETS } from './PopAssets';

export type TabKey = 'alumnos' | 'asistencia' | 'certificados';

interface StudentDemo {
  id: number;
  name: string;
  course: string;
  progress: number;
  paid: boolean;
  attended: boolean;
  color: string;
}

const DEMO_STUDENTS: StudentDemo[] = [
  { id: 1, name: 'Camila Herrera', course: 'Inglés B2', progress: 92, paid: true, attended: true, color: '#09B5BD' },
  { id: 2, name: 'Lucas Morales', course: 'Francés A2', progress: 78, paid: true, attended: true, color: '#FFC107' },
  { id: 3, name: 'Ana Sofía Díaz', course: 'Inglés A1', progress: 64, paid: false, attended: false, color: '#FF3975' },
  { id: 4, name: 'Diego Castillo', course: 'Alemán B1', progress: 100, paid: true, attended: true, color: '#FF5500' },
];

interface StudentCertDashboardProps {
  onTabChange?: (tab: TabKey) => void;
}

export function StudentCertDashboard({ onTabChange }: StudentCertDashboardProps = {}) {
  const [activeTab, setActiveTab] = useState<TabKey>('alumnos');
  const [highlightRow, setHighlightRow] = useState(0);
  const [attendanceMap, setAttendanceMap] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
    4: true,
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      setHighlightRow((prev) => (prev + 1) % DEMO_STUDENTS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const toggleAttendance = (studentId: number) => {
    setAttendanceMap((prev) => ({ ...prev, [studentId]: !prev[studentId] }));
  };

  return (
    <div className="relative w-full">
      {/* Decorative Bauhaus backing shapes */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -top-8 -left-8 w-28 h-28 rounded-full bg-[#FFC107] animate-sun-rise z-0"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-6 -right-6 w-36 h-24 bg-[#FF3975] border-[3px] border-[#071C2C] z-0"
      />

      {/* Main dashboard window */}
      <div className="relative z-10 rounded-2xl bg-[#FFF5E5] border-[3px] border-[#071C2C] shadow-[10px_10px_0_#071C2C] overflow-hidden">
        {/* Header bar */}
        <div className="bg-[#071C2C] px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-3 h-3 rounded-full bg-[#FF3975]" />
            <span className="w-3 h-3 rounded-full bg-[#FFC107]" />
            <span className="w-3 h-3 rounded-full bg-[#09B5BD]" />
          </div>
          <div className="flex items-center gap-1 bg-[#007D8C]/40 p-1 rounded-lg">
            {([
              { key: 'alumnos', label: 'Alumnos' },
              { key: 'asistencia', label: 'Asistencia' },
              { key: 'certificados', label: 'Certificados' },
            ] as const).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  onTabChange?.(tab.key);
                }}
                className={`px-2.5 py-1 text-[11px] font-display font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-[#FFC107] text-[#071C2C]'
                    : 'text-[#FFF5E5]/85 hover:text-[#FFF5E5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="grid sm:grid-cols-12">
          {/* Teal side profile column */}
          <div className="sm:col-span-4 bg-[#007D8C] p-5 flex sm:flex-col items-center sm:items-center justify-between sm:justify-start gap-4 border-b-[3px] sm:border-b-0 sm:border-r-[3px] border-[#071C2C]">
            <div className="w-16 h-16 rounded-full bg-[#A8D8CC] border-[3px] border-[#071C2C] flex items-center justify-center shrink-0">
              <User size={30} className="text-[#071C2C]" strokeWidth={2.5} />
            </div>
            <div className="sm:text-center flex-1 sm:flex-none">
              <p className="font-display font-bold text-[#FFF5E5] text-sm">Panel de Alumnos</p>
              <p className="text-xs text-[#FFF5E5]/80 mt-0.5 tabular-nums">4 demostraciones</p>
            </div>
            <div className="hidden sm:flex flex-col gap-2 w-full mt-auto">
              <div className="bg-[#071C2C] rounded-lg px-3 py-2 text-[#FFF5E5] flex items-center justify-between text-xs">
                <span>Certificados</span>
                <span className="font-bold text-[#FFC107] tabular-nums">18</span>
              </div>
              <div className="bg-[#FFF5E5] border-2 border-[#071C2C] rounded-lg px-3 py-2 text-[#071C2C] flex items-center justify-between text-xs font-bold">
                <span>Asistencia</span>
                <span className="tabular-nums text-[#007D8C]">
                  {Math.round(
                    (Object.values(attendanceMap).filter(Boolean).length / DEMO_STUDENTS.length) * 100
                  )}
                  %
                </span>
              </div>
            </div>
          </div>

          {/* Interactive view */}
          <div className="sm:col-span-8 p-5 min-h-[268px] flex flex-col justify-between bg-[#FFF5E5]">
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === 'alumnos' && (
                <motion.div
                  key="alumnos"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-3"
                >
                  {DEMO_STUDENTS.map((student, idx) => {
                    const isFocused = idx === highlightRow;
                    return (
                      <div
                        key={student.id}
                        className={`rounded-xl border-2 border-[#071C2C] px-3.5 py-2.5 flex items-center justify-between gap-3 transition-all duration-300 ${
                          isFocused ? 'bg-white shadow-[4px_4px_0_#09B5BD] -translate-y-0.5' : 'bg-white/75'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <span
                            className="w-8 h-8 rounded-full border-2 border-[#071C2C] flex items-center justify-center shrink-0 font-display font-bold text-xs text-[#071C2C]"
                            style={{ backgroundColor: student.color }}
                          >
                            {student.name.charAt(0)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-display font-bold text-[#071C2C] truncate">
                                {student.name}
                              </p>
                              <span className="text-[11px] font-bold text-[#007D8C] tabular-nums shrink-0">
                                {student.progress}%
                              </span>
                            </div>
                            <div className="mt-1.5 h-2 rounded-full bg-[#071C2C]/12 overflow-hidden">
                              <motion.div
                                initial={false}
                                animate={{ scaleX: student.progress / 100 }}
                                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full origin-left rounded-full"
                                style={{ backgroundColor: student.color }}
                              />
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-[#071C2C]/70 hidden md:inline shrink-0">
                          {student.paid ? 'Al día' : 'Pendiente'}
                        </span>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === 'asistencia' && (
                <motion.div
                  key="asistencia"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  <p className="text-xs font-display font-bold text-[#071C2C]/75">
                    Haz clic para marcar asistencia (datos de ejemplo)
                  </p>
                  {DEMO_STUDENTS.map((student) => {
                    const present = Boolean(attendanceMap[student.id]);
                    return (
                      <button
                        key={student.id}
                        type="button"
                        onClick={() => toggleAttendance(student.id)}
                        className="w-full rounded-xl border-2 border-[#071C2C] bg-white px-3.5 py-2.5 flex items-center justify-between gap-3 hover:shadow-[4px_4px_0_#FFC107] transition-all cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ClipboardCheck
                            size={18}
                            className={present ? 'text-[#007D8C]' : 'text-[#FF3975]'}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-display font-bold text-[#071C2C] truncate">
                              {student.name}
                            </p>
                            <p className="text-[11px] text-[#071C2C]/65">{student.course}</p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-display font-bold px-2.5 py-1 rounded-md border-2 border-[#071C2C] shrink-0 ${
                            present ? 'bg-[#A8D8CC] text-[#071C2C]' : 'bg-[#FFF5E5] text-[#071C2C]'
                          }`}
                        >
                          {present ? 'Presente' : 'Ausente'}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === 'certificados' && (
                <motion.div
                  key="certificados"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white border-[3px] border-[#071C2C] rounded-xl p-5 shadow-[5px_5px_0_#FFC107] relative flex flex-col justify-between min-h-[190px]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold text-[#007D8C]">Certificado digital</p>
                      <h4 className="font-display font-extrabold text-xl text-[#071C2C] mt-1">
                        {DEMO_STUDENTS[highlightRow].name}
                      </h4>
                      <p className="text-xs text-[#071C2C]/75 mt-1">
                        Completó el curso {DEMO_STUDENTS[highlightRow].course}
                      </p>
                    </div>
                    <img
                      src={POP_ASSETS.certificate}
                      alt="Certificado con sello dorado"
                      className="w-20 h-20 object-contain shrink-0 animate-edu-float select-none"
                      draggable={false}
                    />
                  </div>
                  <div className="mt-5 pt-3 border-t-2 border-dashed border-[#071C2C]/20 flex items-center justify-between text-xs font-bold text-[#071C2C]">
                    <span className="flex items-center gap-1.5 text-[#FF5500]">
                      <CheckCircle2 size={15} /> Listo en PDF
                    </span>
                    <span className="text-[#071C2C]/60">Lingo Code</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom status bar */}
            <div className="mt-4 bg-[#FF5500] border-[2.5px] border-[#071C2C] text-white rounded-xl px-4 py-2.5 flex items-center justify-between gap-2 shadow-[3px_3px_0_#071C2C]">
              <div className="flex items-center gap-2 text-xs font-display font-bold">
                <Sparkles size={15} className="text-[#FFC107]" />
                <span>Certificado generado · {DEMO_STUDENTS[highlightRow].name}</span>
              </div>
              <Award size={18} className="shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

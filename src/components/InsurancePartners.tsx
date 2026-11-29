import { WHATSAPP_URL } from '../contact'
import React from 'react'
import { ShieldCheck, FileCheck, ArrowUpRight, Scale, Award } from 'lucide-react'

// [VALIDAR con el dueno] Confirmar cualquier mención de aseguradoras antes de publicarla.
const ALL_INSURERS = ['La Segunda Seguros', 'San Cristóbal', 'Federación Patronal', 'Zurich', 'Seguros Rivadavia', 'La Caja Seguros', 'El Norte Seguros', 'Triunfo Seguros', 'Mercantil Andina', 'Coop Seguros', 'Mutual Patronal', 'Sancor Seguros', 'Allianz', 'Mapfre', 'Provincia Seguros']

export const InsurancePartners: React.FC = () => {
  return (
    <section id="aseguradoras" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-3xl bg-white border-2 border-[#d3d9de] p-6 sm:p-12 shadow-ficha relative overflow-hidden">
        {/* Subtle decorative background */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(#123a6b_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#123a6b]/10 border border-[#123a6b]/20 text-xs font-mono font-bold uppercase tracking-wider text-[#123a6b] mb-3">
            <ShieldCheck className="w-4 h-4 text-[#c0272d]" />
            <span>Gestión y Tramitación de Siniestros</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#123a6b]">
            Consultá la cobertura con tu seguro.{' '}
            <span className="text-[#c0272d]">Nosotros armamos la carpeta completa.</span>
          </h2>
          <p className="mt-4 text-[#475569] text-sm sm:text-base font-sans leading-relaxed">
            Realizamos presupuestos para siniestros de seguros con fotografías del daño, para que tu compañía evalúe el caso con información completa.
          </p>
        </div>

        {/* 3 Step Insurance Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 relative z-10">
          <div className="p-6 rounded-2xl bg-[#f8fafc] border-2 border-[#e2e8f0] hover:border-[#123a6b]/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#123a6b]/10 text-[#123a6b] flex items-center justify-center mb-4">
              <FileCheck className="w-6 h-6 text-[#123a6b]" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#1b1d21] uppercase tracking-wide">
              Presupuesto Digital Detallado
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#64748b] leading-relaxed font-sans">
              Detalle de los paneles dañados con fotografías para presentar a tu productor o compañía.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#f8fafc] border-2 border-[#e2e8f0] hover:border-[#3f7d4f]/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#1b1d21] uppercase tracking-wide">
              Derecho de Libre Elección
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#64748b] leading-relaxed font-sans">
              Consultá con tu aseguradora las condiciones de tu póliza y las opciones de taller disponibles.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#f8fafc] border-2 border-[#e2e8f0] hover:border-[#c0272d]/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#c0272d] flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#1b1d21] uppercase tracking-wide">
              Defensa y Ampliación de Peritaje
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#64748b] leading-relaxed font-sans">
              Podemos documentar daños adicionales con fotografías para que la aseguradora los evalúe.
            </p>
          </div>
        </div>

        {/* Insurers Grid Display */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#f1f5f9] border border-[#cbd5e1] relative z-10">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
            <span className="text-xs font-mono uppercase text-[#123a6b] font-bold tracking-wider">
              Compañías de seguros mencionadas con fines informativos
            </span>
            <span className="text-[11px] font-mono text-[#64748b]">
              Sin convenio ni aprobación implícita
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {ALL_INSURERS.map((ins, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white border border-[#d3d9de] hover:border-[#123a6b] shadow-sm flex flex-col justify-center text-center transition-all group"
              >
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#3f7d4f] group-hover:bg-[#123a6b] transition-colors" />
                  <span className="font-display font-bold text-xs uppercase text-[#1b1d21] group-hover:text-[#123a6b] transition-colors leading-tight">
                    {ins}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#cbd5e1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <span className="text-[#475569] font-sans text-center sm:text-left">
              Realizamos presupuestos para presentar a tu aseguradora. La cobertura y aprobación dependen de tu póliza y compañía.
            </span>
            <a
              href={`${WHATSAPP_URL}?text=Hola%20Águila%20Blanca,%20tengo%20que%20hacer%20el%20presupuesto%20para%20mi%20seguro%20por%20granizo.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#123a6b] text-white font-display font-bold uppercase tracking-wider text-xs hover:bg-[#154278] transition-colors shrink-0"
            >
              <span>Consultar por mi Seguro</span>
              <ArrowUpRight className="w-4 h-4 text-[#ffd166]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

import React from 'react'
import { ShieldCheck, FileCheck, ArrowUpRight, Scale, Award } from 'lucide-react'

const ALL_INSURERS = [
  { name: 'La Segunda Seguros', note: 'Presupuestos Oficiales Homologados' },
  { name: 'San Cristóbal', note: 'Inspección y Baremo Aceptado' },
  { name: 'Federación Patronal', note: 'Gestión Directa de Siniestros' },
  { name: 'Zurich', note: 'Cobertura Integral de Granizo' },
  { name: 'Seguros Rivadavia', note: 'Resolución Rápida y Aprobación' },
  { name: 'La Caja Seguros', note: 'Sin Trámites Complicados' },
  { name: 'El Norte Seguros', note: 'Presupuesto Digital Homologado' },
  { name: 'Triunfo Seguros', note: 'Aprobación y Peritaje Rápido' },
  { name: 'Mercantil Andina', note: 'Gestión Completa de Carpeta' },
  { name: 'Coop Seguros', note: 'Cobertura Sin Traba Administrativa' },
  { name: 'Mutual Patronal', note: 'Homologación de Costos Directa' },
  { name: 'Sancor Seguros', note: 'Atención a Asegurados' },
  { name: 'Allianz', note: 'Estándar Internacional PDR' },
  { name: 'Mapfre', note: 'Preservación de Pintura Original' },
  { name: 'Provincia Seguros', note: 'Trámite Oficial Inmediato' },
]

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
            Tu seguro cubre el arreglo.{' '}
            <span className="text-[#c0272d]">Nosotros armamos la carpeta completa.</span>
          </h2>
          <p className="mt-4 text-[#475569] text-sm sm:text-base font-sans leading-relaxed">
            No pierdas tiempo con peritajes incompletos ni formularios confusos. Armamos el <strong>presupuesto oficial digital con fotos periciales en alta resolución</strong> y defendemos la cotización real para que no tengas que pagar nada de tu bolsillo.
          </p>
        </div>

        {/* 3 Step Insurance Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 relative z-10">
          <div className="p-6 rounded-2xl bg-[#f8fafc] border-2 border-[#e2e8f0] hover:border-[#123a6b]/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#123a6b]/10 text-[#123a6b] flex items-center justify-center mb-4">
              <FileCheck className="w-6 h-6 text-[#123a6b]" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#1b1d21] uppercase tracking-wide">
              Presupuesto Oficial Digital
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#64748b] leading-relaxed font-sans">
              Detalle de cada panel dañado con fotografías bajo luz lineal técnica. Presupuesto listo y aceptado en menos de 2 horas para enviar a tu productor o compañía.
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
              Por ley de pólizas en Argentina, tenés derecho a elegir libremente el taller donde reparar tu vehículo. Protegé la originalidad de fábrica sin que te impongan masillar tu auto.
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
              ¿El perito no contó todos los impactos del granizo? Confeccionamos la ampliación técnica con respaldo fotográfico para que la aseguradora apruebe el 100% de los daños reales.
            </p>
          </div>
        </div>

        {/* Insurers Grid Display */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#f1f5f9] border border-[#cbd5e1] relative z-10">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
            <span className="text-xs font-mono uppercase text-[#123a6b] font-bold tracking-wider">
              Aseguradoras y Compañías Homologadas en Toda la Argentina
            </span>
            <span className="text-[11px] font-mono text-[#64748b]">
              Aceptación garantizada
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
                    {ins.name}
                  </span>
                </div>
                <span className="text-[10px] text-[#64748b] font-sans">
                  {ins.note}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#cbd5e1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <span className="text-[#475569] font-sans text-center sm:text-left">
              ¿Tenés otra compañía aseguradora no listada acá? Trabajamos con <strong>todas las empresas del mercado</strong>.
            </span>
            <a
              href="https://wa.me/5493402483083?text=Hola%20Águila%20Blanca,%20tengo%20que%20hacer%20el%20presupuesto%20para%20mi%20seguro%20por%20granizo."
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

import React from 'react'
import { Users, Truck, MapPin, ShieldAlert, Award, Clock, ChevronRight, MessageCircle } from 'lucide-react'

export const MobileSquadSection: React.FC = () => {
  return (
    <section id="equipo-movil" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Container Card with Premium Craftsmanship Aesthetic */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0e274a] via-[#123a6b] to-[#154278] border-2 border-[#1c4f8c] shadow-ficha-lg text-white overflow-hidden relative">
        {/* Visual background ambient gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(#ffd166_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

        <div className="p-6 sm:p-12 lg:p-16 relative z-10">
          {/* Header Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 backdrop-blur-md text-xs font-mono font-bold uppercase tracking-wider text-[#ffd166] mb-5 shadow-sm">
            <Truck className="w-4 h-4 text-[#ffd166]" />
            <span>Unidad Móvil de Respuesta Rápida • Cobertura Nacional</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                Equipo Técnico Especializado:{' '}
                <span className="text-[#ffd166]">
                  Nos instalamos donde cae el granizo.
                </span>
              </h2>

              <p className="text-slate-100 text-sm sm:text-base leading-relaxed font-sans font-normal">
                No importa dónde ocurra la tormenta: contamos con un <strong>equipo profesional de técnicos sacabollos de alta precisión</strong> y equipamiento móvil. Nos trasladamos a la zona afectada, previa coordinación y según disponibilidad, para reparar flotas, concesionarias y vehículos particulares.
              </p>

              {/* 4 Feature Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
                  <div className="flex items-center gap-2.5 text-white font-display font-bold text-xs uppercase mb-1">
                    <Users className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Equipo Multidisciplinario</span>
                  </div>
                  <p className="text-[11px] text-sky-100 font-sans">
                    Varios técnicos trabajando en simultáneo. El plazo depende de la cantidad de unidades y del daño.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
                  <div className="flex items-center gap-2.5 text-white font-display font-bold text-xs uppercase mb-1">
                    <MapPin className="w-4 h-4 text-[#ffd166] shrink-0" />
                    <span>Despliegue In-Situ</span>
                  </div>
                  <p className="text-[11px] text-sky-100 font-sans">
                    Montamos nuestro taller móvil en tu galpón, agencia, playón o taller local.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
                  <div className="flex items-center gap-2.5 text-white font-display font-bold text-xs uppercase mb-1">
                    <ShieldAlert className="w-4 h-4 text-sky-300 shrink-0" />
                    <span>Emergencias Climáticas</span>
                  </div>
                  <p className="text-[11px] text-sky-100 font-sans">
                    Atención tras pedradas masivas, previa coordinación y según disponibilidad.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
                  <div className="flex items-center gap-2.5 text-white font-display font-bold text-xs uppercase mb-1">
                    <Award className="w-4 h-4 text-[#ffd166] shrink-0" />
                    <span>Conservación de pintura cuando es viable</span>
                  </div>
                  <p className="text-[11px] text-sky-100 font-sans">
                    La técnica busca conservar la pintura original, según el estado de cada panel.
                  </p>
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="https://wa.me/5493402483083?text=Hola%20Águila%20Blanca,%20necesito%20coordinar%20el%20equipo%20para%20una%20zona%20afectada%20por%20granizo."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pdr-primary px-6 py-3.5 rounded-xl text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                  <span>Coordinar Despliegue de Equipo</span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                <div className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-xs text-sky-200 font-mono">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  <span>Previa coordinación y según disponibilidad</span>
                </div>
              </div>
            </div>

            {/* Right Visual Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-black">
                <img
                  src="/images/amarok-inspection-light-corrected.jpg"
                  alt="Lámpara de inspección PDR sobre soporte junto a una camioneta"
                  className="w-full h-[320px] sm:h-[380px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e274a] via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0e274a]/90 border border-white/15 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-mono font-bold uppercase text-[#ffd166]">
                      Capacidad Operativa Activa
                    </span>
                  </div>
                  <p className="text-xs font-display uppercase font-bold text-white leading-tight">
                    Equipo móvil para atender una o varias unidades a la vez
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import React from 'react'
import { Wrench, CheckCircle } from 'lucide-react'

const PROCESS_ITEMS = [
  {
    step: '01',
    title: 'Diagnóstico bajo Panel Óptico',
    tag: 'Inspección de Precisión',
    desc: 'Uso de pantallas de luz lineal graduada que reflejan líneas paralelas sobre la chapa. Cada quiebre en la línea revela la profundidad exacta del impacto sin tocar el vehículo.',
    image: '/images/hilux-pdr-before.jpg',
    badge: 'Inspección con luz lineal',
  },
  {
    step: '02',
    title: 'Desabollado desde el Interior',
    tag: 'Artesanía de Alta Precisión',
    desc: 'Acceso por detrás del panel mediante varillas de acero templado. Masajeamos la memoria elástica del metal hasta devolverlo a su cota original sin dañar la pintura de fábrica.',
    image: '/images/pdr-interior-light-corrected.jpg',
    badge: 'Trabajo artesanal',
  },
  {
    step: '03',
    title: 'Tracción Externa por Adhesión',
    tag: 'Zonas sin Acceso Interno',
    desc: 'En parantes o dobles fondos donde no ingresa la varilla, utilizamos chupones y adhesivos estructurales termofusibles de desprendimiento en frío para levantar el golpe limpiamente.',
    image: '/images/pdr-pillar-glue-pulling.jpg',
    badge: 'Técnica Complementaria',
  },
  {
    step: '04',
    title: 'Acabado y Reflejo Espejo',
    tag: 'Control Final de Calidad',
    desc: 'Verificación óptica del panel y del acabado. Buscamos conservar la pintura original cuando el daño lo permite.',
    image: '/images/pdr-final-check-fiat-cronos.jpg',
    badge: 'Control final',
  },
]

export const ProcessVisualGallery: React.FC = () => {
  return (
    <section id="como-trabajamos" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#123a6b]/10 border border-[#123a6b]/20 text-xs font-mono font-bold uppercase tracking-wider text-[#123a6b] mb-3">
          <Wrench className="w-4 h-4 text-[#c0272d]" />
          <span>El Detalle de Nuestro Laburo</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#123a6b]">
          ¿Cómo se Trabaja un Auto?{' '}
          <span className="text-[#c0272d]">Paso a Paso en Taller</span>
        </h2>
        <p className="mt-3 text-[#475569] text-base sm:text-lg font-sans">
          Así se combinan la técnica artesanal, el instrumental específico y el control visual en cada reparación. Imágenes ilustrativas del proceso.
        </p>
      </div>

      {/* 4 Cards Grid with Rich Real Photographs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROCESS_ITEMS.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white border-2 border-[#d3d9de] shadow-ficha overflow-hidden flex flex-col justify-between group hover:border-[#123a6b] transition-all duration-300"
          >
            {/* Image Container */}
            <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${item.step === '04' ? 'from-black/40 via-transparent' : 'from-black/70 via-black/20'} to-transparent`} />
              
              {/* Step Pill */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#123a6b] text-white font-mono text-xs font-extrabold uppercase tracking-wider shadow">
                {item.step}
              </div>

              {/* Badge Pill */}
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#c0272d] text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow">
                {item.badge}
              </div>

              <div className="absolute bottom-2.5 left-3 right-3">
                <span className="text-[11px] font-mono text-[#ffd166] font-semibold tracking-wide block uppercase">
                  {item.tag}
                </span>
              </div>
            </div>

            {/* Content Container */}
            <div className="p-5 flex-grow flex flex-col justify-between bg-white">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1b1d21] uppercase leading-tight group-hover:text-[#123a6b] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs text-[#64748b] leading-relaxed font-sans">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#e2e8f0] flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#123a6b]">
                <CheckCircle className="w-3.5 h-3.5 text-[#3f7d4f]" />
                <span>Garantía escrita según presupuesto</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

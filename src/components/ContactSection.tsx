import { WHATSAPP_URL } from '../contact'
import React from 'react'
import { MessageCircle, Clock, MapPin, ShieldCheck, Instagram } from 'lucide-react'

export const ContactSection: React.FC = () => {
  return (
    <section id="contacto" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-[#123a6b] via-[#154278] to-[#1c4f8c] text-white p-8 sm:p-14 border-2 border-[#123a6b] shadow-ficha-lg relative overflow-hidden">
        {/* Background ambient pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),transparent)] pointer-events-none" />

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 relative z-10">
          <span className="px-3 py-1 rounded-full bg-white/10 text-[#ffd166] text-xs font-mono font-bold uppercase tracking-wider border border-white/20">
            Diagnóstico Sin Cargo por WhatsApp
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mt-4">
            ¿Tenés un bollo en tu auto?{' '}
            <span className="text-[#ffd166]">Escribinos ahora</span>
          </h2>
          <p className="mt-3 text-sky-100 text-sm sm:text-base font-sans">
            Envianos una foto o video del daño por WhatsApp para recibir una estimación preliminar sin cargo. El presupuesto definitivo requiere inspección.
          </p>
        </div>

        {/* 3 Quick Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 relative z-10 max-w-4xl mx-auto text-left">
          <div className="p-4 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#ffd166] text-[#123a6b] flex items-center justify-center font-display font-black text-sm shrink-0">
              1
            </div>
            <div>
              <strong className="text-white block font-display text-sm uppercase tracking-wider">
                Sacale una foto
              </strong>
              <p className="text-xs text-sky-200 mt-0.5">
                Fotografiá el golpe con luz natural de costado para ver el reflejo.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#ffd166] text-[#123a6b] flex items-center justify-center font-display font-black text-sm shrink-0">
              2
            </div>
            <div>
              <strong className="text-white block font-display text-sm uppercase tracking-wider">
                Envianos por WhatsApp
              </strong>
              <p className="text-xs text-sky-200 mt-0.5">
                Tocá el botón de abajo y adjuntá la foto con el modelo de tu auto.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#ffd166] text-[#123a6b] flex items-center justify-center font-display font-black text-sm shrink-0">
              3
            </div>
            <div>
              <strong className="text-white block font-display text-sm uppercase tracking-wider">
                Estimación Preliminar
              </strong>
              <p className="text-xs text-sky-200 mt-0.5">
                Evaluamos la viabilidad de PDR. El presupuesto definitivo se entrega tras inspección.
              </p>
            </div>
          </div>
        </div>

        {/* Big Action Button */}
        <div className="text-center mb-12 relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`${WHATSAPP_URL}?text=Hola%20Águila%20Blanca,%20les%20adjunto%20fotos%20del%20daño%20de%20mi%20auto%20para%20presupuestar.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pdr-primary inline-flex items-center justify-center gap-3 px-8 py-4.5 rounded-xl text-white font-display font-black text-base sm:text-lg uppercase tracking-wider group w-full sm:w-auto"
          >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
            <span>Enviar Fotos por WhatsApp Ahora</span>
          </a>

          <a
            href="https://www.instagram.com/sacabollos_aguilablanca/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-95 text-white font-display font-bold text-sm uppercase tracking-wider hover:scale-[1.02] transition-all w-full sm:w-auto shadow-md"
          >
            <Instagram className="w-5 h-5 text-white" />
            <span>Ver Trabajos en Instagram</span>
          </a>
        </div>

        {/* 3 Pillars of Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/15 text-xs sm:text-sm relative z-10">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#ffd166] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <strong className="text-white block font-display text-sm uppercase tracking-wider">Horarios de Taller</strong>
              <p className="text-sky-200 mt-1">Lunes a Viernes: 08:00 a 17:00 hs</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-sky-200 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <strong className="text-white block font-display text-sm uppercase tracking-wider">Atención y Presupuestos</strong>
              <p className="text-sky-200 mt-1">Inspección óptica artesanal y evaluación en el acto</p>
              <p className="text-sky-200">Asesoramiento personalizado sin turno previo</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-emerald-300 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <strong className="text-white block font-display text-sm uppercase tracking-wider">Compromiso de Calidad</strong>
              <p className="text-sky-200 mt-1">Acabado artesanal de máxima precisión</p>
              <p className="text-emerald-300 font-semibold">Garantía escrita sobre el trabajo, según presupuesto</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

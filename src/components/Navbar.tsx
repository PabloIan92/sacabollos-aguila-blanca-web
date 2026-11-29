import { WHATSAPP_URL } from '../contact'
import React, { useState } from 'react'
import { MessageCircle, Menu, X, Instagram } from 'lucide-react'

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-[#123a6b] text-white border-b border-white/15 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <img
              src="/assets/aguila-simbolo-transparente.png"
              width="489"
              height="253"
              alt="Águila Blanca Sacabollos"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain shrink-0 filter drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)] group-hover:scale-105 transition-transform"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xl sm:text-2xl font-black tracking-wider text-white uppercase group-hover:text-[#ffd166] transition-colors">
                  Águila Blanca
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <p className="text-[11px] text-sky-200 font-mono tracking-wider uppercase">
                Taller Sacabollos Artesanal • PDR
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider font-mono text-sky-100">
            <a href="#que-es" className="hover:text-white transition-colors">
              ¿Qué es PDR?
            </a>
            <a href="#como-trabajamos" className="hover:text-white transition-colors">
              El Oficio
            </a>
            <a href="#equipo-movil" className="hover:text-white transition-colors text-[#ffd166]">
              Equipo Móvil
            </a>
            <a href="#aseguradoras" className="hover:text-white transition-colors">
              Seguros
            </a>
            <a href="#galeria" className="hover:text-white transition-colors">
              Antes y Después
            </a>
            <a href="#contacto" className="hover:text-white transition-colors">
              Contacto
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://www.instagram.com/sacabollos_aguilablanca/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @sacabollos_aguilablanca"
              className="p-2 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white hover:opacity-90 rounded-lg transition-transform hover:scale-105 flex items-center justify-center shadow-sm"
              title="Seguinos en Instagram @sacabollos_aguilablanca"
            >
              <Instagram className="w-4 h-4 text-white" />
            </a>
            <a
              href={`${WHATSAPP_URL}?text=Hola%20Águila%20Blanca,%20quisiera%20enviarles%20una%20foto%20para%20cotizar%20un%20bollo%20de%20mi%20auto.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pdr-primary px-4 py-2 text-xs font-display font-bold uppercase tracking-wider text-white rounded-lg flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Consultar WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="https://www.instagram.com/sacabollos_aguilablanca/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @sacabollos_aguilablanca"
              className="p-2 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white hover:opacity-90 rounded-lg transition-transform hover:scale-105 shadow-sm"
            >
              <Instagram className="w-4 h-4 text-white" />
            </a>
            <a
              href={`${WHATSAPP_URL}?text=Hola%20Águila%20Blanca,%20quisiera%20cotizar%20un%20arreglo.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pdr-primary p-2 text-white rounded-lg"
              aria-label="Pedir Presupuesto"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="menu-movil"
              className="btn-pdr-secondary p-2 text-white rounded-lg"
              aria-label="Menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div id="menu-movil" className="lg:hidden border-t border-white/15 bg-[#123a6b]/98 px-4 py-4 space-y-3 font-mono text-xs">
            <div className="grid grid-cols-1 gap-2">
              <a
                href="#que-es"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-white"
              >
                ¿Qué es Sacabollos (PDR)?
              </a>
              <a
                href="#como-trabajamos"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-white"
              >
                Cómo Trabajamos (Fotos de Proceso)
              </a>
              <a
                href="#equipo-movil"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded bg-white/10 text-[#ffd166] font-bold"
              >
                Equipo Móvil Granizo (Cobertura Nacional)
              </a>
              <a
                href="#aseguradoras"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-white"
              >
                Compañías de Seguros
              </a>
              <a
                href="#galeria"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-white"
              >
                Fotos de Antes y Después
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded bg-white/15 text-[#ffd166] font-bold"
              >
                Contacto y Diagnóstico WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

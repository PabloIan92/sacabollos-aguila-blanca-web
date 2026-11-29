import React from 'react'

const faqs = [
  {
    question: '¿Qué es el desabollado sin pintura (PDR)?',
    answer: 'Es una técnica para reparar abolladuras sin masilla ni repintado, cuando el estado de la chapa y la pintura lo permite.',
  },
  {
    question: '¿Trabajan con siniestros de seguros?',
    answer: 'Realizamos presupuestos con fotografías para presentar a la aseguradora. La cobertura y la aprobación dependen de cada póliza y compañía.',
  },
  {
    question: '¿Cómo pido una estimación?',
    answer: 'Enviá fotos del daño por WhatsApp. La estimación inicial es sin cargo y el presupuesto definitivo requiere inspección del vehículo.',
  },
]

export const SeoFaq: React.FC = () => (
  <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
    <h2 className="font-display text-3xl font-bold text-[#123a6b] mb-6">Preguntas frecuentes</h2>
    <div className="space-y-4">
      {faqs.map(({ question, answer }) => (
        <div key={question} className="rounded-xl bg-white border border-[#d3d9de] p-5">
          <h3 className="font-display font-bold text-[#123a6b]">{question}</h3>
          <p className="mt-2 text-[#475569]">{answer}</p>
        </div>
      ))}
    </div>
  </section>
)

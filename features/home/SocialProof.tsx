'use client';

import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Silva',
    role: 'Moradora do Picerno',
    content: 'O melhor sorvete de Sumaré! O de Ninho com Nutella é simplesmente divino. Atendimento nota 10.',
    rating: 5
  },
  {
    name: 'João Oliveira',
    role: 'Cliente Fiel',
    content: 'Ambiente super agradável para levar a família. As crianças adoram e o preço é justo pela qualidade.',
    rating: 5
  },
  {
    name: 'Ana Costa',
    role: 'Local Guide',
    content: 'Surpreendente! Muito mais cremoso que as marcas famosas. Virei fã de carteirinha.',
    rating: 5
  }
];

export const SocialProof = () => {
  return (
    <section id="depoimentos" className="py-20 bg-primary text-primary-content relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Quem prova, se apaixona</h2>
          <p className="text-primary-content/80 text-lg">Veja o que nossos clientes estão dizendo.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="card bg-base-100 text-base-content shadow-xl border-none">
              <div className="card-body">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-warning text-warning" />
                  ))}
                </div>
                <p className="italic mb-6">"{t.content}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="avatar placeholder">
                    <div className="bg-neutral text-neutral-content rounded-full w-10">
                      <span className="text-xs">{t.name.charAt(0)}</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-xs opacity-70">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

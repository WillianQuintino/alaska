'use client';

import { MapPin, Clock, Phone } from 'lucide-react';

export const LocationSection = () => {
  return (
    <section id="localizacao" className="py-20 bg-base-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl text-primary font-bold mb-4">Nossas Unidades</h2>
          <div className="w-24 h-2 bg-secondary mx-auto rounded-full"></div>
          <p className="mt-4 text-base-content/70 font-body">Venha nos visitar em uma de nossas lojas em Sumaré.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            {/* Unidade 1 */}
            <div className="bg-base-100 dark:bg-base-100/5 rounded-[2rem] p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300 border border-base-200 dark:border-white/5">
                <div className="flex items-center gap-4 mb-6">
                    <div className="bg-primary/10 p-4 rounded-full text-primary">
                        <MapPin size={32} />
                    </div>
                    <div>
                        <h3 className="font-heading text-2xl font-bold text-neutral">Jardim Europa</h3>
                        <p className="text-sm text-gray-500 font-body">Matriz</p>
                    </div>
                </div>
                <div className="space-y-4 font-body text-base-content/70">
                    <p className="flex items-start gap-3">
                        <MapPin className="mt-1 text-secondary shrink-0" size={18} />
                        <span>Av. da Amizade, 1234 - Jardim Europa, Sumaré - SP</span>
                    </p>
                    <p className="flex items-center gap-3">
                        <Clock className="text-secondary shrink-0" size={18} />
                        <span>Ter a Dom: 13h às 22h</span>
                    </p>
                    <a href="https://maps.google.com" target="_blank" className="btn btn-outline btn-primary w-full rounded-xl mt-4">
                        Ver no Mapa
                    </a>
                </div>
            </div>

            {/* Unidade 2 */}
            <div className="bg-base-100 dark:bg-base-100/5 rounded-[2rem] p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300 border border-base-200 dark:border-white/5">
                <div className="flex items-center gap-4 mb-6">
                    <div className="bg-secondary/10 p-4 rounded-full text-secondary">
                        <MapPin size={32} />
                    </div>
                    <div>
                        <h3 className="font-heading text-2xl font-bold text-neutral">Jardim Picerno</h3>
                        <p className="text-sm text-gray-500 font-body">Filial</p>
                    </div>
                </div>
                <div className="space-y-4 font-body text-base-content/70">
                    <p className="flex items-start gap-3">
                        <MapPin className="mt-1 text-primary shrink-0" size={18} />
                        <span>Rua das Flores, 567 - Jardim Picerno II, Sumaré - SP</span>
                    </p>
                    <p className="flex items-center gap-3">
                        <Clock className="text-primary shrink-0" size={18} />
                        <span>Ter a Dom: 13h às 22h</span>
                    </p>
                    <a href="https://maps.google.com" target="_blank" className="btn btn-outline btn-secondary w-full rounded-xl mt-4 font-heading">
                        Ver no Mapa
                    </a>
                </div>
            </div>

            {/* Unidade 3 - Nova Odessa */}
            <div className="bg-base-100 dark:bg-base-100/5 rounded-[2rem] p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300 border border-base-200 dark:border-white/5">
                <div className="flex items-center gap-4 mb-6">
                    <div className="bg-accent/10 p-4 rounded-full text-accent">
                        <MapPin size={32} />
                    </div>
                    <div>
                        <h3 className="font-heading text-2xl font-bold text-neutral">Nova Odessa</h3>
                        <p className="text-sm text-gray-500 font-body">Jardim Europa</p>
                    </div>
                </div>
                <div className="space-y-4 font-body text-base-content/70">
                    <p className="flex items-start gap-3">
                        <MapPin className="mt-1 text-accent shrink-0" size={18} />
                        <span>Rua Carmine Picone, 38 - Jd. Europa, Nova Odessa - SP</span>
                    </p>
                    <p className="flex items-center gap-3">
                        <Clock className="text-accent shrink-0" size={18} />
                        <span>Ter a Dom: 13h às 22h</span>
                    </p>
                    <a href="https://maps.google.com" target="_blank" className="btn btn-outline btn-accent w-full rounded-xl mt-4 font-heading">
                        Ver no Mapa
                    </a>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

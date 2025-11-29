'use client';

import { Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

export const Footer = () => {
  return (
    <footer className="bg-neutral text-neutral-content pt-16 pb-8">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                
                {/* Brand */}
                <div className="col-span-1 md:col-span-1">
                    <div className="relative w-48 h-16 mb-4">
                        <Image src="/logo-transparent.png" alt="Alaska Sorvetes" fill className="object-contain object-left brightness-0 invert opacity-90" />
                    </div>
                    <p className="text-neutral-content/60 mb-6 font-body">Transformando frutas e leite em momentos inesquecíveis desde 2010.</p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-neutral-content/10 flex items-center justify-center hover:bg-primary hover:text-white transition"><Instagram size={20} /></a>
                        <a href="#" className="w-10 h-10 rounded-full bg-neutral-content/10 flex items-center justify-center hover:bg-secondary hover:text-white transition"><Facebook size={20} /></a>
                    </div>
                </div>

                {/* Unidades */}
                <div className="col-span-1 md:col-span-2">
                    <h3 className="font-bold text-xl mb-6 border-b border-neutral-content/20 pb-2 inline-block font-heading">Nossas Unidades</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-neutral-content/5 p-4 rounded-xl hover:bg-neutral-content/10 transition">
                            <h4 className="text-secondary font-bold mb-2 font-heading"><MapPin className="inline mr-2" size={16}/>Jardim Europa</h4>
                            <p className="text-neutral-content/60 text-sm font-body">Av. da Amizade, 1234<br/>Sumaré - SP</p>
                        </div>
                        <div className="bg-neutral-content/5 p-4 rounded-xl hover:bg-neutral-content/10 transition">
                            <h4 className="text-secondary font-bold mb-2 font-heading"><MapPin className="inline mr-2" size={16}/>Jardim Picerno</h4>
                            <p className="text-neutral-content/60 text-sm font-body">Rua das Flores, 567<br/>Sumaré - SP</p>
                        </div>
                    </div>
                </div>

                {/* Contato */}
                <div>
                    <h3 className="font-bold text-xl mb-6 border-b border-neutral-content/20 pb-2 inline-block font-heading">Atendimento</h3>
                    <p className="text-neutral-content/60 mb-2 font-body">Terça a Domingo</p>
                    <p className="text-neutral-content font-bold mb-6 font-heading">13:00 às 22:00</p>
                    <a href="https://wa.me/551938836207" className="block w-full bg-success text-white text-center py-2 rounded-lg font-bold hover:bg-success/80 transition">
                        <Phone className="inline mr-2" size={18} /> WhatsApp
                    </a>
                </div>
            </div>

            <div className="border-t border-neutral-content/10 pt-8 text-center text-sm text-neutral-content/40 font-body">
                &copy; 2025 Alaska Sorvetes e Açaí. Todos os direitos reservados.
            </div>
        </div>
    </footer>
  );
};

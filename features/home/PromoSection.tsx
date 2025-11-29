'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export const PromoSection = () => {
  return (
    <section id="promo" className="py-12 bg-base-100">
        <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-accent to-purple-900 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-12"
            >
                {/* Partículas decorativas */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                
                {/* Imagem do Flyer */}
                <div className="md:w-1/3 relative z-10 transform md:-rotate-6 hover:rotate-0 transition duration-300">
                    <Image 
                        src="/images/product-1-premium.png" 
                        alt="Promoção Alaska" 
                        width={400}
                        height={500}
                        className="rounded-xl shadow-lg border-4 border-white/20 w-full object-cover"
                    />
                </div>

                {/* Texto Promo */}
                <div className="md:w-2/3 text-white text-center md:text-left z-10">
                    <div className="badge badge-warning badge-lg font-black uppercase tracking-wider mb-4 transform -rotate-2 p-4">
                        Oferta Relâmpago
                    </div>
                    <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">Quarta-feira em Dobro!</h2>
                    <p className="text-xl md:text-2xl text-purple-100 mb-8 font-light font-body">
                        Não passe vontade sozinho. Compre um Açaí e leve a felicidade em dobro.
                    </p>
                    
                    <div className="flex flex-col md:flex-row items-center gap-6 justify-center md:justify-start">
                        <div className="text-center md:text-left">
                            <span className="block text-sm opacity-70">Apenas</span>
                            <span className="text-5xl font-heading font-bold text-warning">R$ 20,00</span>
                        </div>
                        <div className="h-12 w-px bg-white/20 hidden md:block"></div>
                        <p className="text-sm opacity-80 max-w-xs text-center md:text-left">
                            *2 copos de 300ml. Válido nas unidades Jd. Europa e Jd. Picerno. Apresente o print no caixa.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    </section>
  );
};

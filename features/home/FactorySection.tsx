'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Factory, MessageCircle } from 'lucide-react';
import Image from 'next/image';

export const FactorySection = () => {
  return (
    <section id="fabrica" className="py-20 bg-base-100 overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2 relative"
            >
                <div className="absolute -left-10 -top-10 w-40 h-40 bg-secondary/20 rounded-full blur-2xl"></div>
                <Image 
                    src="/images/product-2-premium.png" 
                    alt="Mesa de produtos Alaska" 
                    width={600}
                    height={400}
                    className="rounded-[2rem] shadow-2xl relative z-10 w-full object-cover"
                />
                {/* Card Flutuante */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -bottom-6 -right-6 bg-base-100 p-6 rounded-2xl shadow-xl z-20 hidden md:block border-l-4 border-secondary"
                >
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-full text-secondary">
                            <Factory size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-neutral font-heading">Controle de Qualidade</p>
                            <p className="text-sm text-gray-500 font-body">Ingredientes selecionados</p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2"
            >
                <h4 className="text-secondary font-bold tracking-wider uppercase mb-2 font-heading">Seja um parceiro</h4>
                <h2 className="font-heading text-4xl font-bold text-neutral mb-6">Qualidade de Fábrica no seu Negócio</h2>
                <p className="text-lg text-base-content/70 mb-6 font-body">
                    A Alaska não é apenas uma sorveteria, é uma indústria de sabores. Oferecemos condições especiais para revendedores, buffets e eventos.
                </p>
                <ul className="space-y-4 mb-8 font-body">
                    <li className="flex items-center gap-3 text-base-content/80">
                        <CheckCircle2 className="text-success" /> Produção própria diária
                    </li>
                    <li className="flex items-center gap-3 text-base-content/80">
                        <CheckCircle2 className="text-success" /> Margem de lucro atrativa para revenda
                    </li>
                    <li className="flex items-center gap-3 text-base-content/80">
                        <CheckCircle2 className="text-success" /> Variedade de sabores exclusivos
                    </li>
                </ul>
                <a href="https://wa.me/551938836207" target="_blank" className="btn btn-primary btn-lg rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all gap-2 text-white font-heading">
                    <MessageCircle size={20} />
                    Falar com Representante
                </a>
            </motion.div>
        </div>
    </section>
  );
};

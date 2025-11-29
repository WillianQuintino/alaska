'use client';

import { motion } from 'framer-motion';
import { Utensils, MapPin, Snowflake } from 'lucide-react';
import Image from 'next/image';
import { FloatingIceCream } from './FloatingIceCream';

export const Hero = () => {
  return (
    <header id="inicio" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-br from-base-100 to-base-200 dark:from-base-300 dark:to-base-100 min-h-[90vh] flex items-center transition-colors duration-500">
        <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
            
            {/* Texto */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 text-center md:text-left z-10"
            >
                <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                    <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-1 rounded-full font-bold text-sm border border-secondary/20">
                        <Snowflake size={16} /> Refrescância Pura
                    </span>
                    <div className="hidden md:block"><FloatingIceCream /></div>
                </div>
                <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-black text-primary mb-6 leading-tight drop-shadow-sm">
                    O Sabor <br/>
                    <span className="text-rotate">
                        <div className="block">
                            <span className="block text-secondary">Premium</span>
                            <span className="block text-accent">Inesquecível</span>
                            <span className="block text-secondary">da Família</span>
                            <span className="block text-accent">Refrescante</span>
                            <span className="block text-secondary">Premium</span>
                        </div>
                    </span>
                    <br/> do Bairro
                </h1>
                <p className="text-xl text-base-content/70 mb-8 max-w-lg mx-auto md:mx-0 font-body">
                    O autêntico açaí e sorvete artesanal, direto da nossa fábrica para o seu momento feliz. Cremoso, saboroso e irresistível.
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                    <a href="#cardapio" className="btn btn-primary btn-lg rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all gap-2 text-white border-none font-heading">
                        <Utensils size={20} /> Ver Cardápio
                    </a>
                    <a href="#localizacao" className="btn btn-outline btn-secondary btn-lg rounded-full border-2 hover:bg-secondary/10 gap-2 font-heading">
                        <MapPin size={20} /> Nossas Lojas
                    </a>
                </div>
            </motion.div>

            {/* Imagem Hero (Floating) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex-1 flex justify-center relative z-10"
            >
                {/* Bolha de fundo decorativa */}
                <div className="absolute w-[120%] h-[120%] bg-secondary/10 rounded-full blur-3xl -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
                
                {/* A imagem principal flutuando */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                >
                    <Image 
                        src="/images/hero-premium.png" 
                        alt="Copo de Açaí Recheado Alaska" 
                        width={500}
                        height={600}
                        className="object-cover drop-shadow-2xl rotate-3 hover:rotate-0 transition duration-500 rounded-[2rem]"
                    />
                </motion.div>
            </motion.div>
        </div>
        
        {/* Elemento de onda na base */}
        <div className="absolute bottom-0 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path className="fill-base-100 dark:fill-base-100 transition-colors duration-500" fillOpacity="1" d="M0,96L48,122.7C96,149,192,203,288,208C384,213,480,171,576,138.7C672,107,768,85,864,101.3C960,117,1056,171,1152,197.3C1248,224,1344,224,1392,224L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>
        </div>
    </header>
  );
};

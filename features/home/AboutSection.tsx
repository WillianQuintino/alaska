'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Heart, Star, Award } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 bg-base-200 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
               <Image 
                src="/images/product-1-premium.png" 
                alt="História da Alaska Sorvetes" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-heading font-bold text-2xl">Desde 2010</p>
                <p className="font-body text-white/80">Criando sorrisos em Sumaré</p>
              </div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-white dark:bg-base-100 p-4 rounded-2xl shadow-xl border border-base-200"
            >
                <div className="flex items-center gap-2">
                    <div className="bg-yellow-100 p-2 rounded-full">
                        <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                    </div>
                    <div>
                        <p className="font-bold text-sm font-heading">Top 1</p>
                        <p className="text-xs text-base-content/60">Da Região</p>
                    </div>
                </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2 font-heading">Nossa História</h4>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-base-content mb-6">
              Mais que sorvete, <span className="text-secondary">uma paixão.</span>
            </h2>
            <p className="text-lg text-base-content/70 mb-6 font-body leading-relaxed">
              Tudo começou com um sonho simples: trazer o verdadeiro sabor da fruta para o dia a dia das pessoas. 
              Na Alaska, cada pote é resultado de uma seleção rigorosa de ingredientes e um processo de fabricação 
              que une tradição e tecnologia.
            </p>
            <p className="text-lg text-base-content/70 mb-8 font-body leading-relaxed">
              Não usamos apenas "aromas", usamos frutas de verdade. Nosso leite vem de produtores locais certificados, 
              garantindo cremosidade e frescor inigualáveis.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary mt-1">
                        <Heart size={24} />
                    </div>
                    <div>
                        <h5 className="font-bold font-heading text-lg mb-1">Feito com Amor</h5>
                        <p className="text-sm text-base-content/60">Receitas de família aprimoradas ao longo de décadas.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="bg-secondary/10 p-3 rounded-xl text-secondary mt-1">
                        <Award size={24} />
                    </div>
                    <div>
                        <h5 className="font-bold font-heading text-lg mb-1">Qualidade Premium</h5>
                        <p className="text-sm text-base-content/60">Ingredientes selecionados e controle rigoroso.</p>
                    </div>
                </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

'use client';

import { Heart, Leaf, Award, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  {
    icon: Heart,
    title: 'Feito com Amor',
    description: 'Receitas de família, preparadas diariamente com dedicação total.'
  },
  {
    icon: Leaf,
    title: 'Ingredientes Frescos',
    description: 'Frutas selecionadas e leite fresco. Nada de misturas prontas.'
  },
  {
    icon: Award,
    title: 'Qualidade Premium',
    description: 'Textura cremosa e sabor intenso que você só encontra aqui.'
  },
  {
    icon: Clock,
    title: 'Sempre Aberto',
    description: 'Seu desejo de sorvete atendido todos os dias da semana.'
  }
];

export const BenefitsSection = () => {
  return (
    <section id="sobre" className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-3xl hover:bg-base-200/50 transition-colors"
            >
              <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
                <benefit.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral mb-2">{benefit.title}</h3>
              <p className="text-base-content/70">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

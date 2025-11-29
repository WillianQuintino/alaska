'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Açaí Artístico',
    description: 'Montagens exclusivas com frutas frescas cortadas na hora. Uma obra de arte.',
    image: '/images/product-1-premium.png',
    tag: 'Premium',
    color: 'badge-primary'
  },
  {
    id: 2,
    name: 'Ninho Trufado',
    description: 'O equilíbrio perfeito entre o chocolate trufado e o leite ninho cremoso.',
    image: '/images/product-2-premium.png',
    tag: 'Mais Vendido',
    color: 'badge-secondary'
  },
  {
    id: 3,
    name: 'Morango do Amor',
    description: 'A combinação apaixonante de morango fresco com nossa base cremosa.',
    image: '/images/product-morango-amor.jpg',
    tag: 'Novidade',
    color: 'badge-accent'
  },
  {
    id: 4,
    name: 'Linha Fábrica',
    description: 'Potes de 1L e 2L para você ter a qualidade Alaska no freezer da sua casa.',
    image: '/images/WhatsApp Image 2025-11-28 at 17.16.08 (2).jpeg',
    tag: 'Família',
    color: 'badge-info'
  },
  {
    id: 5,
    name: 'Especiais da Casa',
    description: 'Sabores que você só encontra aqui. Venha experimentar!',
    image: '/images/WhatsApp Image 2025-11-28 at 17.16.09.jpeg',
    tag: 'Exclusivo',
    color: 'badge-warning'
  }
];

export const ProductShowcase = () => {
  return (
    <section id="sabores" className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl text-accent font-bold mb-4">Favoritos da Galera</h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group relative"
            >
              <div className="hover-3d">
                <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200 dark:border-white/5 p-4 h-full">
                    <div className="relative overflow-hidden rounded-2xl h-56 md:h-64 mb-4 bg-gray-50 dark:bg-white/5">
                        <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover object-top group-hover:scale-110 transition duration-500"
                        />
                        <div className={`badge badge-lg absolute top-3 right-3 font-bold shadow-sm ${product.color} text-white border-none`}>
                        {product.tag}
                        </div>
                    </div>
                    
                    <h3 className="card-title font-heading text-xl text-base-content mb-2">{product.name}</h3>
                    <p className="text-base-content/70 mb-4 font-body text-sm line-clamp-2">{product.description}</p>
                    
                    <div className="card-actions mt-auto">
                        <button className="btn btn-primary w-full rounded-xl shadow-lg hover:shadow-primary/30 text-white font-bold font-heading">
                        <ShoppingBag size={18} className="mr-2" />
                        Peça Agora
                        </button>
                    </div>
                </div>
                {/* 8 empty divs required for hover-3d */}
                <div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

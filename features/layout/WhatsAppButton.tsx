'use client';

import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/551938836207"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative">
        <div className="relative bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 flex items-center gap-3 backdrop-blur-sm border border-white/20">
          <MessageCircle size={32} fill="white" className="drop-shadow-sm" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-bold text-lg">
            Peça no Zap
          </span>
        </div>
      </div>
    </motion.a>
  );
};

'use client';

import { motion } from 'framer-motion';
import { IceCream } from 'lucide-react';

export const FloatingIceCream = () => {
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="text-primary drop-shadow-lg"
      >
        <IceCream size={64} />
      </motion.div>
      
      {/* Sparkles */}
      <motion.div
        animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        className="absolute top-0 right-0 text-secondary"
      >
        ✨
      </motion.div>
      <motion.div
        animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-2 left-2 text-accent"
      >
        ✨
      </motion.div>
    </div>
  );
};

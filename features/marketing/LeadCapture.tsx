'use client';

import { useState, useEffect } from 'react';
import { X, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LeadCapture = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasSeen, setHasSeen] = useState(false);

  useEffect(() => {
    // Check if user has already seen the modal
    const seen = localStorage.getItem('alask_lead_capture_seen');
    if (seen) {
      setHasSeen(true);
      return;
    }

    // Show modal after 8 seconds if not seen
    const timer = setTimeout(() => setIsOpen(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('alask_lead_capture_seen', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && !hasSeen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 cursor-pointer"
          onClick={handleClose} // Close on backdrop click
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-base-100 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden relative cursor-default"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
          >
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 btn btn-circle btn-sm btn-ghost z-10"
            >
              <X size={20} />
            </button>

            <div className="bg-primary text-primary-content p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
                <Gift size={32} />
              </div>
              <h3 className="text-2xl font-bold">Ganhe 10% OFF</h3>
              <p className="text-primary-content/80 text-sm mt-2">
                Na sua primeira compra! Entre para o Clube Alask e receba ofertas exclusivas.
              </p>
            </div>

            <div className="p-8 space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Seu melhor e-mail</span>
                </label>
                <input type="email" placeholder="exemplo@email.com" className="input input-bordered w-full rounded-xl" />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">WhatsApp (Opcional)</span>
                </label>
                <input type="tel" placeholder="(19) 99999-9999" className="input input-bordered w-full rounded-xl" />
              </div>
              <button className="btn btn-primary w-full rounded-xl shadow-lg shadow-primary/20">
                Quero meu Desconto
              </button>
              
              <button 
                onClick={handleClose}
                className="w-full text-center text-sm text-base-content/50 hover:text-base-content transition-colors mt-2"
              >
                Não, obrigado. Prefiro pagar preço cheio.
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

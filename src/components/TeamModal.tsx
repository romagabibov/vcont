import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n';

export default function TeamModal({ isOpen, onClose, team }: { isOpen: boolean, onClose: () => void, team: any[] }) {
  const { t } = useLanguage();
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-xl"
        >
          <motion.div 
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            className="bg-[var(--color-black2)] border border-white/10 w-full max-w-6xl max-h-[90vh] overflow-y-auto relative flex flex-col"
          >
            <button onClick={onClose} className="absolute top-6 right-6 z-10 text-white/50 hover:text-white transition-colors">
              <X size={32} />
            </button>
            
            <div className="p-10 md:p-16">
              <h2 className="text-4xl md:text-5xl uppercase mb-12 tracking-[10px] font-black font-display">{t('team.title')}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {team.map((m, i) => (
                  <div key={m.id} className="group relative overflow-hidden border border-white/10 bg-white/5 p-8 flex flex-col justify-end min-h-[400px]">
                    {m.photo && (
                      <div 
                        className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-60"
                        style={{ backgroundImage: `url(${m.photo})` }}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    <div className="relative z-10">
                      <span className="text-[var(--color-gold)] font-bold tracking-widest text-sm mb-2 block">{m.num}</span>
                      <h3 className="uppercase text-3xl font-black tracking-wide mb-2 font-display">{m.name}</h3>
                      <p className="text-white/70 font-medium tracking-widest uppercase text-xs mb-4">{m.role}</p>
                      <p className="text-white/80 text-sm leading-relaxed opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">{m.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

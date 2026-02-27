
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, MessageCircle } from 'lucide-react';
import { GALLERY_ITEMS, BUSINESS_INFO } from '../constants';

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<any | null>(null);

  const filters = ['All', 'Mehendi', 'Haldi', 'Outdoor', 'Evening'];
  const filteredImages = activeFilter === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(img => img.category === activeFilter);

  return (
    <div className="bg-ivory min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold font-bold uppercase tracking-[0.5em] text-[10px] block mb-6"
          >
            Visual Inspiration
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-serif font-bold text-maroon mb-10"
          >
            Event Themes
          </motion.h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-slate-600 text-xl max-w-3xl mx-auto leading-relaxed italic">
            "Capturing the majestic transformation of venues using our premium wholesale supplies."
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-8 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeFilter === filter 
                  ? 'bg-maroon text-gold shadow-lg' 
                  : 'bg-white text-maroon/60 border border-gold/10 hover:border-gold hover:text-maroon'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[600px]">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={img.id} 
                onClick={() => setSelectedImage(img)}
                className="relative group overflow-hidden rounded-[2rem] shadow-xl aspect-[4/5] cursor-zoom-in border border-gold/10"
              >
                <img 
                  src={img.src} 
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] brightness-[0.9] group-hover:brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-gold text-[9px] font-bold uppercase tracking-widest mb-2">{img.category} Collection</span>
                  <p className="text-white font-serif font-bold text-2xl mb-4">{img.title}</p>
                  <div className="flex items-center text-gold text-[10px] font-bold uppercase tracking-widest gap-2">
                    <Maximize2 className="w-4 h-4" />
                    View Full Setup
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Call to Action */}
        <div className="mt-32 bg-maroon p-12 md:p-20 rounded-[3rem] shadow-2xl text-center border border-gold/30 relative overflow-hidden">
           <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/gold-scale.png')]"></div>
           <h3 className="text-4xl font-serif font-bold text-gold mb-6 relative z-10">Inspired by our collection?</h3>
           <p className="text-ivory/70 mb-10 text-xl italic max-w-xl mx-auto relative z-10">"Secure these premium materials at commercial rates for your business projects."</p>
           <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <button 
                onClick={() => document.getElementById('inquiry-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gold text-maroon px-10 py-4 rounded-xl font-bold shadow-lg hover:bg-white transition-all text-xs tracking-widest uppercase"
              >
                Request Price List
              </button>
              <a 
                href={`https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=Hello Janta Stores, I saw your gallery and I am interested in bulk supplies.`}
                target="_blank"
                rel="noreferrer"
                className="bg-transparent border-2 border-gold text-gold px-10 py-4 rounded-xl font-bold hover:bg-gold/10 transition-all text-xs tracking-widest uppercase flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Consultation
              </a>
           </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-maroon/95 backdrop-blur-md p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white hover:text-gold transition-colors p-2"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-5xl w-full max-h-full flex flex-col items-center" 
              onClick={e => e.stopPropagation()}
            >
               <img 
                 src={selectedImage.src} 
                 alt={selectedImage.title} 
                 className="max-w-full max-h-[75vh] rounded-[1.5rem] shadow-2xl border border-gold/20 object-contain"
               />
               <div className="mt-8 text-center">
                  <span className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-2 block">{selectedImage.category} Theme</span>
                  <h3 className="text-white font-serif text-3xl font-bold mb-4">{selectedImage.title}</h3>
                  <button 
                     className="text-gold hover:underline font-bold text-xs uppercase tracking-widest"
                     onClick={() => {
                       setSelectedImage(null);
                       document.getElementById('inquiry-section')?.scrollIntoView({ behavior: 'smooth' });
                     }}
                  >
                     Inquire about this setup
                  </button>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;

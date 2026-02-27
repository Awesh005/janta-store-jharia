
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=2000',
    title: 'Grand Wedding Panadals',
    subtitle: 'Exquisite fabrics and artisanal craftsmanship for legendary celebrations.'
  },
  {
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2000',
    title: 'Heritage Furniture Collection',
    subtitle: 'Classic Maharaja sofas and intricate stage furniture for royal events.'
  },
  {
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2000',
    title: 'Wholesale Decoration Supplies',
    subtitle: 'India\'s leading source for premium event decoration materials since 1995.'
  }
];

const HeroCarousel: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden bg-maroon">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={SLIDES[current].image}
            alt={SLIDES[current].title}
            className="h-full w-full object-cover brightness-[0.4] scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-maroon/40 via-transparent to-maroon/80" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="max-w-5xl"
            >
              <span className="text-gold font-bold uppercase tracking-[0.5em] text-[10px] md:text-xs mb-8 block">Premium Wholesale Decor</span>
              <h1 className="font-serif text-5xl md:text-9xl text-white mb-8 leading-[1] tracking-tight">
                {SLIDES[current].title}
              </h1>
              <p className="text-ivory/80 text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-light leading-relaxed italic">
                "{SLIDES[current].subtitle}"
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button
                  onClick={onExplore}
                  className="bg-gold hover:bg-white text-maroon px-12 py-5 rounded-xl font-bold text-sm transition-all shadow-2xl hover:scale-105 active:scale-95 uppercase tracking-widest flex items-center justify-center gap-3"
                >
                  View Collections
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => document.getElementById('inquiry-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-transparent border border-gold text-gold px-12 py-5 rounded-xl font-bold text-sm transition-all hover:bg-gold/10 backdrop-blur-sm uppercase tracking-widest"
                >
                  Bulk Enquiry
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-6 md:px-10 z-20 pointer-events-none">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-all pointer-events-auto backdrop-blur-sm"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
        <button 
          onClick={nextSlide}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-all pointer-events-auto backdrop-blur-sm"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 flex -translate-x-1/2 space-x-4 z-20">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 transition-all rounded-full ${
              i === current ? 'w-12 bg-gold' : 'w-4 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;


import React from 'react';
import { motion } from 'framer-motion';
import { BUSINESS_INFO } from '../constants';
import { CheckCircle2, Award, Users, Clock } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Hero Section */}
      <section className="bg-maroon py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-scale.png')] opacity-10"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <span className="text-gold font-bold uppercase tracking-[0.5em] text-[10px] block mb-8">Established in {BUSINESS_INFO.since}</span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight">A Legacy of Trust</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-ivory/70 text-xl md:text-2xl font-light italic">"Excellence in wholesale event materials for over three decades."</p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto py-32 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="absolute -inset-4 border-2 border-gold/20 rounded-[2rem]"></div>
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200" 
              alt="Our Story" 
              className="rounded-[1.5rem] shadow-2xl z-10 relative w-full aspect-square object-cover" 
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-maroon leading-tight">
              Honoring Heritage at {BUSINESS_INFO.name}
            </h2>
            <div className="space-y-6 text-slate-700 leading-relaxed text-lg italic">
              <p>
                Founded amidst the cultural richness of Dhanbad, <strong>{BUSINESS_INFO.name}</strong> has evolved into Jharkhand's premier wholesale destination for grand celebrations.
              </p>
              <p>
                We source only the finest fabrics and artisan furniture, ensuring every event planner has access to materials that define elegance and resilience.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-maroon/5 rounded-xl flex items-center justify-center text-maroon shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-maroon">Premium Quality</h4>
                  <p className="text-xs text-slate-500">Handpicked materials</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-maroon/5 rounded-xl flex items-center justify-center text-maroon shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-maroon">5000+ Clients</h4>
                  <p className="text-xs text-slate-500">Trusted by professionals</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Showroom Section */}
      <section className="py-32 px-6 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-serif font-bold text-maroon mb-12">Visit Our Grand Showroom</h2>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-maroon p-12 md:p-20 rounded-[3rem] shadow-2xl inline-block w-full border border-gold/30 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-scale.png')] opacity-5"></div>
            <p className="text-2xl md:text-4xl font-serif mb-8 text-white leading-tight relative z-10">{BUSINESS_INFO.address}</p>
            <div className="h-0.5 w-24 bg-gold mx-auto mb-8 relative z-10"></div>
            <div className="flex items-center justify-center gap-3 text-gold relative z-10">
              <Clock className="w-5 h-5" />
              <p className="text-lg font-bold uppercase tracking-[0.2em]">{BUSINESS_INFO.phone}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

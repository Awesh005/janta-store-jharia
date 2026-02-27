
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Shield, Zap, ArrowRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import InquiryForm from '../components/InquiryForm';
import HeroCarousel from '../components/HeroCarousel';
import { BUSINESS_INFO } from '../constants';

const Home: React.FC<{ onNavigate: (v: string) => void }> = ({ onNavigate }) => {
  const [showInquiry, setShowInquiry] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-ivory">
      {/* Cinematic Hero */}
      <HeroCarousel onExplore={() => onNavigate('products')} />

      {/* Trust Badges / Stats */}
      <section className="py-12 bg-maroon text-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-scale.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
          {BUSINESS_INFO.stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-serif font-black mb-2">{stat.value}</div>
              <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] opacity-80">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brand Value Props */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-maroon mb-4">The Janta Standard</h2>
            <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">Uncompromising quality and trust built over three decades of excellence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Shield className="w-10 h-10" />, title: 'Quality Guaranteed', desc: 'Every fabric and fixture is double-checked for wholesale excellence.' },
              { icon: <Star className="w-10 h-10" />, title: 'Wholesale Pricing', desc: 'Industry-best rates directly from manufacturers to event planners.' },
              { icon: <Zap className="w-10 h-10" />, title: 'Prompt Supply', desc: 'Efficient logistics ensuring your grand vision is delivered on time.' }
            ].map((prop, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-3xl bg-ivory border border-gold/10 text-center space-y-4 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto text-maroon shadow-sm border border-gold/5">
                  {prop.icon}
                </div>
                <h3 className="font-serif text-2xl font-bold text-maroon">{prop.title}</h3>
                <p className="text-slate-500 leading-relaxed">{prop.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-ivory relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="text-left">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-maroon mb-4">Commercial Collections</h2>
              <div className="w-24 h-1 bg-gold mb-6"></div>
              <p className="text-slate-600 max-w-xl text-lg">Curated departments for professional event planners and wholesale buyers.</p>
            </div>
            <button 
              onClick={() => onNavigate('products')}
              className="flex items-center gap-2 text-maroon font-bold hover:text-gold transition-colors group"
            >
              Explore Full Catalog <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Tent Materials', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800&seed=tent' },
              { name: 'Wedding Furniture', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800&seed=furniture' },
              { name: 'Event Lighting', img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800&seed=lighting' }
            ].map((cat, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="group relative h-[35rem] rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl"
                onClick={() => onNavigate('products')}
              >
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 brightness-75 group-hover:brightness-50" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-transparent to-transparent flex flex-col justify-end p-10">
                  <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] mb-3">Department</span>
                  <h3 className="text-3xl font-bold text-white mb-6 font-serif">{cat.name}</h3>
                  <div className="flex items-center text-ivory group-hover:text-gold transition-colors font-bold text-sm">
                    View Wholesale Pricing <ArrowRight className="w-5 h-5 ml-3" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-maroon mb-4">Client Voices</h2>
            <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {BUSINESS_INFO.testimonials.map((t, i) => (
              <div key={i} className="bg-ivory p-10 rounded-3xl border border-gold/10 relative">
                <div className="absolute top-8 left-8 text-gold/20">
                  <svg className="w-12 h-12 fill-current" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 18.866 19.883 22 16.017 22H14.017V21ZM1 21L1 18C1 16.8954 1.89543 16 3 16H6C6.55228 16 7 15.5523 7 15V9C7 8.44772 6.55228 8 6 8H3C1.89543 8 1 7.10457 1 6V5C1 3.89543 1.89543 3 3 3H6C8.20914 3 10 4.79086 10 7V15C10 18.866 6.86599 22 3 22H1V21Z" /></svg>
                </div>
                <p className="text-slate-600 text-lg italic mb-8 relative z-10">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-maroon rounded-full flex items-center justify-center text-gold font-bold">{t.name[0]}</div>
                  <div>
                    <div className="font-bold text-maroon">{t.name}</div>
                    <div className="text-xs text-gold-dark font-bold uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry-section" className="py-24 bg-ivory relative">
        <div className="max-w-4xl mx-auto px-6">
           <div className="text-center mb-16">
             <span className="text-maroon font-bold uppercase tracking-[0.4em] text-[10px] block mb-4">Request Commercial Quotation</span>
             <h2 className="text-4xl font-serif font-bold text-maroon">Wholesale Order Inquiry</h2>
             <div className="w-20 h-1 bg-gold mx-auto mt-6"></div>
           </div>
           <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-gold/10 relative">
             <InquiryForm onSuccess={() => alert("Requirement received. Our team will contact you shortly.")} />
           </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-maroon mb-4">Frequently Asked</h2>
            <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          </div>
          <div className="space-y-6">
            {BUSINESS_INFO.faqs.map((faq, i) => (
              <div key={i} className="border-b border-gold/10 pb-6">
                <h3 className="text-xl font-bold text-maroon mb-3 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  {faq.question}
                </h3>
                <p className="text-slate-600 pl-8">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky CTA */}
      <div className="fixed bottom-24 right-6 z-40 flex flex-col gap-3">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          onClick={() => document.getElementById('inquiry-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-gold text-maroon p-4 rounded-full shadow-2xl border border-maroon/20 flex items-center justify-center"
          title="Get Quote"
        >
          <Star className="w-6 h-6" />
        </motion.button>
      </div>
    </div>
  );
};

export default Home;

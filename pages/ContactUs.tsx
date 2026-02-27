
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import InquiryForm from '../components/InquiryForm';

const ContactUs: React.FC = () => {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Hero Section */}
      <section className="bg-maroon py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold font-bold uppercase tracking-[0.5em] text-[10px] block mb-8"
          >
            Personalized Service
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 tracking-tight"
          >
            Direct Access
          </motion.h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-ivory/80 text-xl md:text-2xl max-w-2xl mx-auto font-light italic">
            "Our proprietors are available for bulk consultations and bespoke material sourcing."
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-32 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <h2 className="text-4xl font-serif font-bold text-maroon mb-12">Visit Our Establishment</h2>
            
            <div className="space-y-10">
              <div className="flex items-start">
                <div className="w-14 h-14 bg-white border border-gold/20 rounded-2xl flex items-center justify-center text-maroon shrink-0 shadow-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="ml-6">
                  <h4 className="font-serif font-bold text-maroon text-xl mb-2">Heritage Store Location</h4>
                  <p className="text-slate-600 leading-relaxed text-lg italic">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-14 h-14 bg-white border border-gold/20 rounded-2xl flex items-center justify-center text-maroon shrink-0 shadow-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="ml-6">
                  <h4 className="font-serif font-bold text-maroon text-xl mb-2">Direct Communication</h4>
                  <p className="text-slate-600 text-lg font-bold">{BUSINESS_INFO.phone}</p>
                  <p className="text-slate-600 text-lg italic">{BUSINESS_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-14 h-14 bg-white border border-gold/20 rounded-2xl flex items-center justify-center text-maroon shrink-0 shadow-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="ml-6">
                  <h4 className="font-serif font-bold text-maroon text-xl mb-2">Showroom Timings</h4>
                  <p className="text-gold-dark text-lg font-bold uppercase tracking-widest">{BUSINESS_INFO.workingHours}</p>
                </div>
              </div>
            </div>

            <div className="bg-maroon/5 p-8 rounded-[2rem] border border-gold/10 flex items-center gap-6">
              <div className="w-12 h-12 bg-maroon text-gold rounded-full flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h5 className="font-bold text-maroon">Wholesale Only</h5>
                <p className="text-sm text-slate-500">We specialize in bulk orders for commercial event professionals.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white p-10 md:p-16 rounded-[3rem] border border-gold/10 shadow-2xl relative"
          >
            <div className="absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-gold"></div>
            <h2 className="text-3xl font-serif font-bold text-maroon mb-4 leading-tight">Secure Message Portal</h2>
            <p className="text-slate-500 mb-10 text-xs uppercase tracking-widest font-bold">All commercial inquiries are strictly confidential.</p>
            <InquiryForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;

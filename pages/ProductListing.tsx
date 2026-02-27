
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ArrowRight, CheckCircle2, ShoppingBag } from 'lucide-react';
import { PRODUCTS, Product, BUSINESS_INFO } from '../constants';
import InquiryForm from '../components/InquiryForm';

const ProductListing: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = ['All', 'Tent Materials', 'Wedding Decoration', 'Furniture', 'Lighting'];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-ivory min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-bold uppercase tracking-[0.5em] text-[10px] block mb-6"
          >
            Exquisite Selection
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-maroon mb-6 tracking-tight"
          >
            Wholesale Catalog
          </motion.h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-xl max-w-3xl mx-auto leading-relaxed italic"
          >
            "Serving Dhanbad's grandest visions since 1995 with premium fabrics, furniture, and decorative arts."
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16 bg-white/50 p-8 rounded-3xl border border-gold/10 backdrop-blur-sm shadow-sm">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-maroon text-gold shadow-lg' 
                    : 'bg-white text-maroon/60 border border-gold/10 hover:border-gold hover:text-maroon'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:max-w-md">
            <input 
              type="text" 
              placeholder="Search catalog collections..." 
              className="w-full pl-12 pr-6 py-4 rounded-full bg-white border border-gold/10 focus:ring-2 focus:ring-gold/10 focus:border-gold outline-none transition-all font-semibold text-maroon"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
          </div>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={product.id} 
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-gold/10 hover:border-gold/30 flex flex-col"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                  />
                  
                  {product.badge && (
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-white shadow-lg ${
                      product.badge === 'Best Seller' ? 'bg-emerald' : 
                      product.badge === 'New Arrival' ? 'bg-warm-orange' : 
                      'bg-maroon'
                    }`}>
                      {product.badge}
                    </div>
                  )}

                  <div className="absolute inset-0 bg-maroon/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     <div className="bg-gold text-maroon p-3 rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform duration-300">
                        <Search className="w-6 h-6" />
                     </div>
                  </div>
                </div>
                
                <div className="p-8 text-center flex-grow flex flex-col">
                  <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-gold mb-3 block">{product.category}</span>
                  <h3 className="text-xl font-serif font-bold text-maroon mb-3">{product.name}</h3>
                  <p className="text-slate-500 text-sm italic mb-6 line-clamp-2">"{product.description}"</p>
                  
                  <div className="mt-auto">
                    <button className="w-full py-3.5 bg-ivory text-maroon font-bold rounded-xl border border-gold/20 group-hover:bg-maroon group-hover:text-gold transition-all duration-300 uppercase text-[10px] tracking-widest">
                      Enquire Wholesale
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gold/20 max-w-2xl mx-auto shadow-sm">
            <p className="text-maroon text-xl font-serif font-bold mb-4">No matching collections found.</p>
            <button 
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="text-gold font-bold uppercase tracking-widest text-[10px] hover:underline"
            >
              Reset Search Filters
            </button>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-maroon/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] overflow-hidden max-w-5xl w-full shadow-2xl relative flex flex-col md:flex-row max-h-[90vh] border border-gold/20"
            >
              <button 
                onClick={() => setSelectedProduct(null)} 
                className="absolute top-6 right-6 z-20 bg-ivory/80 backdrop-blur hover:bg-gold rounded-full p-2 text-maroon transition-all shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.name} />
              </div>
              
              <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                <div className="bg-gold/10 text-gold-dark w-fit px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] mb-6 border border-gold/10">
                  Premium Wholesale Stock
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-maroon mb-4 leading-tight">{selectedProduct.name}</h2>
                <p className="text-slate-600 leading-relaxed text-lg mb-8 italic">"{selectedProduct.description}"</p>
                
                <div className="space-y-6 mb-10">
                  <h4 className="text-maroon font-bold uppercase text-[10px] tracking-[0.3em] border-b border-gold/10 pb-3">Artisan Specifications</h4>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedProduct.specs.map((spec, i) => (
                      <div key={i} className="flex items-center text-slate-800 font-semibold text-sm">
                        <CheckCircle2 className="w-4 h-4 text-gold mr-3 shrink-0" />
                        {spec}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-maroon p-8 rounded-[2rem] text-ivory relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-scale.png')] opacity-5 pointer-events-none"></div>
                  <p className="text-gold text-[9px] font-bold uppercase tracking-[0.4em] mb-3 relative z-10">Pricing Inquiry</p>
                  <p className="text-2xl font-serif mb-6 text-white relative z-10">Commercial Rates on Request</p>
                  
                  <div className="space-y-3 relative z-10">
                    <button 
                      onClick={() => {
                        const el = document.getElementById('inquiry-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                        setSelectedProduct(null);
                      }}
                      className="w-full bg-gold text-maroon font-bold py-4 rounded-xl hover:bg-white transition-all shadow-lg active:scale-95 text-sm uppercase tracking-widest"
                    >
                      Request Full Price List
                    </button>
                    <a 
                      href={`https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=Hello Janta Stores, I am interested in bulk pricing for ${selectedProduct.name}. Please share details.`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-emerald text-white font-bold py-4 rounded-xl hover:bg-emerald-dark transition-all shadow-lg active:scale-95 text-sm uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      WhatsApp Inquiry
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductListing;

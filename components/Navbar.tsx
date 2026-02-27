
import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';

interface NavbarProps {
  businessInfo: any;
  onNavigate: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ businessInfo, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', view: 'home' },
    { label: 'Catalog', view: 'products' },
    { label: 'Gallery', view: 'gallery' },
    { label: 'About', view: 'about' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <nav className="bg-ivory border-b border-gold/30 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <button 
              onClick={() => onNavigate('home')} 
              className="flex-shrink-0 flex items-center group"
            >
              <div className="bg-maroon text-gold p-2 rounded-lg mr-3 shadow-md group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-serif text-xl font-bold tracking-tight text-maroon leading-none uppercase">
                  {businessInfo.name}
                </span>
                <span className="text-[9px] text-gold-dark font-bold uppercase tracking-[0.2em] mt-1">Wholesale Event Decor</span>
              </div>
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <button 
                key={link.view}
                onClick={() => onNavigate(link.view)} 
                className="text-maroon font-semibold text-sm tracking-wide hover:text-gold transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full"></span>
              </button>
            ))}
            <a 
              href={`tel:${businessInfo.phone}`}
              className="bg-maroon text-gold px-5 py-2 rounded-full font-bold text-sm hover:bg-maroon-dark transition-all shadow-md flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-maroon p-2">
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-ivory border-t border-gold/20 py-6 px-4 space-y-4 animate-fade-in shadow-xl">
          {navLinks.map(link => (
            <button 
              key={link.view}
              onClick={() => { onNavigate(link.view); setIsOpen(false); }} 
              className="block w-full text-left px-4 py-3 text-maroon font-bold text-lg hover:bg-gold/10 rounded-xl transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 border-t border-gold/10">
            <a 
              href={`tel:${businessInfo.phone}`}
              className="w-full bg-maroon text-gold py-4 rounded-xl font-bold shadow-lg text-lg flex items-center justify-center gap-3"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};


export default Navbar;

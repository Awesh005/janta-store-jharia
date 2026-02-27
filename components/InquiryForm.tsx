
import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';

interface InquiryFormProps {
  productName?: string;
  onSuccess: () => void;
}

const InquiryForm: React.FC<InquiryFormProps> = ({ productName, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: productName ? `Greetings, I am interested in procuring bulk quantities of ${productName}. Please share your wholesale price list.` : ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      
      // Construct mailto link
      const subject = encodeURIComponent(`Wholesale Inquiry: ${productName || 'General'}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
      
      onSuccess();
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-[10px] font-bold text-maroon uppercase tracking-widest mb-2 ml-2">Proprietor / Contact Name</label>
        <input
          required
          type="text"
          className="w-full px-5 py-3.5 bg-ivory border border-gold/20 rounded-xl focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none font-semibold text-maroon transition-all"
          placeholder="Enter full name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-[10px] font-bold text-maroon uppercase tracking-widest mb-2 ml-2">Business Phone Number</label>
          <input
            required
            type="tel"
            className="w-full px-5 py-3.5 bg-ivory border border-gold/20 rounded-xl focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none font-semibold text-maroon transition-all"
            placeholder="+91"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-maroon uppercase tracking-widest mb-2 ml-2">Official Email Address</label>
          <input
            type="email"
            className="w-full px-5 py-3.5 bg-ivory border border-gold/20 rounded-xl focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none font-semibold text-maroon transition-all"
            placeholder="example@store.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
      </div>
      <div>
        <label className="block text-[10px] font-bold text-maroon uppercase tracking-widest mb-2 ml-2">Bulk Requirements / Specifications</label>
        <textarea
          required
          rows={4}
          className="w-full px-5 py-3.5 bg-ivory border border-gold/20 rounded-xl focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none font-semibold text-maroon transition-all resize-none"
          placeholder="Describe your requirements in detail..."
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        ></textarea>
      </div>
      <button
        disabled={loading}
        type="submit"
        className="w-full bg-maroon hover:bg-maroon-dark text-gold font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center shadow-lg hover:scale-[1.01] active:scale-[0.99]"
      >
        {loading ? (
          <span className="flex items-center">
            <svg className="animate-spin h-5 w-5 mr-3 text-gold" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            SUBMITTING...
          </span>
        ) : (
          'SUBMIT WHOLESALE INQUIRY'
        )}
      </button>
    </form>
  );
};


export default InquiryForm;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Check, ShieldCheck } from 'lucide-react';

// Types
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  paymentLink: string;
}

interface OrderDetails {
  address: string;
  orderId: string;
  product: Product;
}

// Mock Data
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Royal Pearl Kundan Jumka',
    price: 199,
    description: 'Exquisite kundan work with cascading pearls, perfect for bridal wear.',
    image: 'https://drive.google.com/thumbnail?id=1ceznUG_7ljvTvTNfB68FkJAU7UwAOypy&sz=w1000',
    paymentLink: 'https://imjo.in/rGewMN'
  },
  {
    id: '2',
    name: 'Meenakari Gold Drop Jumka',
    price: 250,
    description: 'Traditional Rajasthani meenakari art on 22k gold plated brass.',
    image: 'https://drive.google.com/thumbnail?id=1vaA3TJ5HLf_KfJIIr7_41WC716QzcU_9&sz=w1000',
    paymentLink: 'https://imjo.in/4CxBsM'
  },
  {
    id: '3',
    name: 'Antique Temple Bell Jumka',
    price: 380,
    description: 'South Indian temple jewelry inspired design with intricate carvings.',
    image: 'https://drive.google.com/thumbnail?id=1Dq0Jn-qeMuH10rUsYNeq5FVwULuBbz4G&sz=w1000',
    paymentLink: 'https://imjo.in/p8X396'
  },
  {
    id: '4',
    name: 'Ruby Encrusted Bridal Jumka',
    price: 199,
    description: 'Statement pieces featuring synthetic rubies and gold finish.',
    image: 'https://drive.google.com/thumbnail?id=1VKmpCZnTdoDGtWAILfATL8XxXqR3p_0d&sz=w1000',
    paymentLink: 'https://imjo.in/rGewMN'
  },
  {
    id: '5',
    name: 'Emerald Polki Chandelier Jumka',
    price: 250,
    description: 'Uncut diamond style polki with rich emerald green drops.',
    image: 'https://drive.google.com/thumbnail?id=1jO63qoyN54WmWIJKlO3RuaLJHevKHCYV&sz=w1000',
    paymentLink: 'https://imjo.in/4CxBsM'
  },
  {
    id: '6',
    name: 'Classic Gold Filigree Jumka',
    price: 380,
    description: 'Lightweight everyday wear with delicate wirework.',
    image: 'https://drive.google.com/thumbnail?id=1JzsynWDM249WvhaQkZPwJ0c79erYUDD8&sz=w1000',
    paymentLink: 'https://imjo.in/p8X396'
  },
  {
    id: '7',
    name: 'Oxidized Silver Tribal Jumka',
    price: 199,
    description: 'Boho-chic oxidized silver with ghungroo details.',
    image: 'https://drive.google.com/thumbnail?id=1zhkDKUto0NbTxH_ZQOOXkmr6pOAc5c7X&sz=w1000',
    paymentLink: 'https://imjo.in/rGewMN'
  },
  {
    id: '8',
    name: 'Diamond Studded Lotus Jumka',
    price: 250,
    description: 'Contemporary lotus motif with American diamonds.',
    image: 'https://drive.google.com/thumbnail?id=1e9uoJCr_-w1yvpITObo2bSuYv3Qj9Vmw&sz=w1000',
    paymentLink: 'https://imjo.in/4CxBsM'
  },
  {
    id: '9',
    name: 'Navratna Heritage Jumka',
    price: 380,
    description: 'Nine auspicious stones set in a traditional dome shape.',
    image: 'https://drive.google.com/thumbnail?id=1Dofv7H6yNDtpEjpuvAB7_oospJBfPU1f&sz=w1000',
    paymentLink: 'https://imjo.in/p8X396'
  },
  {
    id: '10',
    name: 'Rose Gold Floral Jumka',
    price: 199,
    description: 'Modern rose gold plating with delicate floral patterns.',
    image: 'https://drive.google.com/thumbnail?id=1On2XFgpUjdssSIncYrZaF3KJ0s3UoqUB&sz=w1000',
    paymentLink: 'https://imjo.in/rGewMN'
  },
  {
    id: '11',
    name: 'Peacock Motif Enamel Jumka',
    price: 250,
    description: 'Vibrant enamel work depicting the royal peacock.',
    image: 'https://drive.google.com/thumbnail?id=1i7Rh_zoeM5dNRzmYZ1rlWTYjNPuSdvKO&sz=w1000',
    paymentLink: 'https://imjo.in/4CxBsM'
  },
  {
    id: '12',
    name: 'Kashmiri Pearl Tassel Jumka',
    price: 380,
    description: 'Long pearl tassels inspired by Kashmiri traditional wear.',
    image: 'https://drive.google.com/thumbnail?id=1ips3LpGN202eWRf8__Cd9gpDEvkwnKtN&sz=w1000',
    paymentLink: 'https://imjo.in/p8X396'
  },
  {
    id: '13',
    name: 'Golden Drop Jumka',
    price: 199,
    description: 'Beautiful golden drop jumka for festive occasions.',
    image: 'https://drive.google.com/thumbnail?id=1Sn9kJAXTXvlYS4TCNrTg_lV7dXs2o2oE&sz=w1000',
    paymentLink: 'https://imjo.in/rGewMN'
  },
  {
    id: '14',
    name: 'Silver Oxidized Jumka',
    price: 250,
    description: 'Classic silver oxidized jumka for everyday wear.',
    image: 'https://drive.google.com/thumbnail?id=1is0pvq9LmI83qPTCjcMRh9KRsxo0EcAt&sz=w1000',
    paymentLink: 'https://imjo.in/4CxBsM'
  }
];

function HomeView({ onBuyNow }: { key?: string, onBuyNow: (p: Product) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Hero Section */}
      <section className="relative h-[20vh] md:h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.15 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
            src="https://images.unsplash.com/photo-1599643478514-4a4e09b52342?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Jewelry" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-[#020202]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020202]/80 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-4">
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 1.2, ease: "easeOut" }}
            className="text-gold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-3 font-light"
          >
            The Epitome of Heritage
          </motion.p>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
            className="text-3xl md:text-5xl lg:text-6xl font-serif mb-4 text-white tracking-wide leading-tight"
          >
            Elegance in Every <span className="text-gradient-gold italic pr-2 font-light">Detail</span>
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
            className="w-16 h-[1px] bg-gradient-gold mx-auto mb-4"
          />
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
            className="text-sm md:text-base text-gray-300 mb-6 font-light tracking-[0.05em] max-w-xl mx-auto leading-relaxed hidden md:block"
          >
            Discover our exclusive collection of handcrafted luxury jumkas, designed for the extraordinary.
          </motion.p>
        </div>
      </section>

      {/* Product Grid */}
      <section id="collection" className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-6 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 lg:gap-12">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
              className="group flex flex-col bg-[#050505] border-gradient-gold transition-all duration-700 rounded-sm overflow-hidden hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
            >
              <div className="relative aspect-square md:aspect-[3/4] overflow-hidden bg-black">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-[3s] ease-out group-hover:scale-110 opacity-70 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700" />
              </div>
              
              <div className="p-2 md:p-6 flex flex-col flex-grow relative z-10 bg-[#050505] text-center md:text-left">
                <div className="flex flex-col items-center md:items-start mb-2 md:mb-4 gap-1 md:gap-3">
                  <h3 className="text-sm md:text-lg font-serif text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#C5A059] group-hover:to-[#FBF5B7] transition-all duration-700 tracking-wide leading-tight md:leading-snug font-light">{product.name}</h3>
                  <span className="text-xs md:text-base text-gradient-gold font-medium tracking-widest">₹{product.price}</span>
                </div>
                <p className="text-[10px] md:text-xs text-gray-400 mb-4 md:mb-6 flex-grow font-light leading-relaxed md:leading-loose tracking-[0.05em]">
                  {product.description}
                </p>
                <div className="mt-auto pt-1 md:pt-2">
                  <button
                    onClick={() => onBuyNow(product)}
                    className="w-full py-2 md:py-3 border border-[#C5A059]/30 text-[#C5A059] hover:bg-gradient-gold hover:text-black hover:border-transparent transition-all duration-700 font-medium tracking-[0.1em] md:tracking-[0.25em] text-xs md:text-sm rounded-sm uppercase relative overflow-hidden group/btn"
                  >
                    <span className="relative z-10">Buy</span>
                    <div className="absolute inset-0 bg-gradient-gold opacity-0 group-hover/btn:opacity-100 transition-opacity duration-700" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

function CheckoutView({ product, onSuccess }: { key?: string, product: Product, onSuccess: (details: OrderDetails) => void }) {
  const [formData, setFormData] = useState({
    address: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.address.trim()) newErrors.address = 'Delivery address is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Redirect to payment link
      window.open(product.paymentLink, '_blank');
      
      // We can also trigger success to show confirmation or just let the user pay
      // For now, we'll just redirect to the payment link
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-20"
    >
      <div className="text-center mb-8 md:mb-20">
        <h1 className="text-2xl md:text-5xl font-serif mb-4 md:mb-6 tracking-wide font-light">Secure Checkout</h1>
        <div className="w-16 md:w-24 h-[1px] bg-gradient-gold mx-auto" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24">
        {/* Order Summary */}
        <div className="lg:col-span-5 lg:order-2">
          <div className="bg-[#050505] border-gradient-gold p-6 md:p-12 rounded-sm sticky top-32 shadow-2xl text-center md:text-left">
            <h2 className="text-xl md:text-2xl font-serif mb-6 md:mb-10 border-b border-white/5 pb-4 md:pb-8 tracking-wide font-light">Order Summary</h2>
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-8 mb-6 md:mb-10">
              <div className="w-24 h-32 md:w-32 md:h-40 bg-black rounded-sm overflow-hidden shrink-0 border border-white/5">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center items-center md:items-start">
                <h3 className="font-serif text-lg md:text-xl text-white mb-2 md:mb-3 tracking-wide leading-snug font-light">{product.name}</h3>
                <p className="text-xs md:text-sm text-gray-400 mb-3 md:mb-5 line-clamp-2 font-light leading-loose tracking-[0.05em] hidden md:block">{product.description}</p>
                <p className="text-gradient-gold text-lg md:text-xl font-medium tracking-widest">₹{product.price}</p>
              </div>
            </div>
            
            <div className="space-y-4 md:space-y-6 text-xs md:text-sm border-t border-white/5 pt-6 md:pt-10 mb-6 md:mb-10 font-light tracking-[0.05em]">
              <div className="flex justify-between items-center text-gray-400">
                <span>Subtotal</span>
                <span className="text-white">₹{product.price}</span>
              </div>
              <div className="flex justify-between items-center text-gray-400">
                <span>Shipping</span>
                <span className="text-[#C5A059]">Complimentary</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center text-xl md:text-2xl font-serif border-t border-white/5 pt-6 md:pt-10 tracking-wide">
              <span className="font-light">Total</span>
              <span className="text-gradient-gold">₹{product.price}</span>
            </div>
            
            <div className="mt-8 md:mt-12 flex items-center justify-center gap-3 text-xs md:text-sm text-gray-500 tracking-[0.2em] uppercase">
              <ShieldCheck className="w-3 h-3 md:w-4 md:h-4 text-[#C5A059]/70" />
              <span>100% Secure Payment</span>
            </div>
          </div>
        </div>

        {/* Checkout Form */}
        <div className="lg:col-span-7 lg:order-1">
          <form onSubmit={handleSubmit} className="bg-[#050505] border-gradient-gold p-6 md:p-16 rounded-sm shadow-2xl text-center md:text-left">
            <h2 className="text-xl md:text-2xl font-serif mb-8 md:mb-12 tracking-wide font-light">Shipping Details</h2>
            
            <div className="space-y-8 md:space-y-10">
              <div>
                <label htmlFor="address" className="block text-xs md:text-sm font-medium text-gray-400 mb-3 md:mb-4 uppercase tracking-[0.2em] text-center md:text-left">
                  Delivery Address
                </label>
                <textarea
                  id="address"
                  rows={4}
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className={`w-full bg-black/80 border ${errors.address ? 'border-red-500/50' : 'border-white/10'} rounded-sm px-4 md:px-6 py-4 md:py-5 text-sm md:text-base text-center md:text-left text-white font-light tracking-[0.05em] focus:outline-none focus:border-[#C5A059]/50 transition-colors resize-none`}
                  placeholder="Enter your complete delivery address"
                />
                {errors.address && <p className="mt-2 md:mt-3 text-xs md:text-sm text-red-400 tracking-wide">{errors.address}</p>}
              </div>
            </div>
            
            <div className="mt-10 md:mt-16">
              <button
                type="submit"
                className="w-full py-4 md:py-6 bg-gradient-gold text-black font-medium tracking-[0.2em] md:tracking-[0.25em] hover:opacity-90 transition-all duration-500 rounded-sm text-sm md:text-base uppercase animate-shimmer shadow-[0_0_30px_rgba(197,160,89,0.15)] hover:shadow-[0_0_40px_rgba(197,160,89,0.3)]"
              >
                Proceed to Pay ₹{product.price}
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'checkout'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('checkout');
    window.scrollTo(0, 0);
  };

  const resetFlow = () => {
    setSelectedProduct(null);
    setCurrentView('home');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-black text-cream font-sans selection:bg-gold/30 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#020202]/90 backdrop-blur-2xl border-b border-white/5 transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-0 md:h-24 flex flex-col md:flex-row items-center justify-center md:justify-between gap-3 md:gap-0">
          <button 
            onClick={resetFlow}
            className="text-xl md:text-3xl font-serif font-light tracking-[0.25em] text-gradient-gold hover:opacity-80 transition-opacity uppercase flex flex-col items-center gap-2 md:gap-4 md:flex-row"
          >
            <img src="/favicon.png" alt="Logo" className="w-8 h-8 md:w-16 md:h-16 rounded-full border border-[#C5A059]/30 shadow-[0_0_15px_rgba(197,160,89,0.3)] object-cover" />
            Glam Jumkas
          </button>
          
          {currentView === 'checkout' && (
            <button 
              onClick={() => setCurrentView('home')}
              className="flex items-center justify-center text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-[#C5A059] transition-colors font-light"
            >
              <ChevronLeft className="w-3 h-3 md:w-4 md:h-4 mr-2 md:mr-3" strokeWidth={1.5} />
              Back to Collection
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pb-0">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <HomeView key="home" onBuyNow={handleBuyNow} />
          )}
          {currentView === 'checkout' && selectedProduct && (
            <CheckoutView 
              key="checkout" 
              product={selectedProduct} 
              onSuccess={() => {}} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-[#020202] border-t border-white/5 py-12 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-serif text-2xl md:text-4xl text-gradient-gold mb-6 md:mb-8 tracking-[0.3em] uppercase font-light">Glam Jumkas</h3>
          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto mb-10 md:mb-16 font-light leading-loose tracking-[0.05em]">
            Curating the finest luxury jumkas for the modern woman. Heritage designs crafted with contemporary elegance.
          </p>
          <div className="flex justify-center space-x-6 text-[10px] md:text-xs text-gray-600 tracking-[0.2em] uppercase">
            <span>© 2026 Glam Jumkas. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag, Search, User, Menu, X, Instagram, Twitter, Mail } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#1A1A1A] font-sans flex flex-col selection:bg-black selection:text-white">
      {/* NAV */}
      <nav className="h-20 px-8 md:px-12 flex items-center justify-between border-b border-gray-200 sticky top-0 bg-[#F9F9F9]/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-4">
          <button 
            className="lg:hidden p-2 -ml-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="text-lg font-bold tracking-[0.4em] uppercase">CATAFAMJ</div>
        </div>

        <div className="hidden lg:flex gap-10 text-[11px] font-semibold tracking-widest uppercase items-center">
          {/* SHOP DROPDOWN */}
          <div className="relative group">
            <span className="hover:opacity-50 cursor-pointer transition-opacity py-8">Shop</span>

            <div className="absolute left-0 top-[3rem] opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 translate-y-2 group-hover:translate-y-0 bg-white shadow-2xl border border-gray-100 p-10 flex gap-16 z-50 min-w-[500px]">
              <div className="flex flex-col gap-3 min-w-[120px]">
                <span className="text-[9px] text-gray-400 mb-2 tracking-widest uppercase font-bold">Men</span>
                <a href="#" className="hover:translate-x-1 transition-transform">T-Shirts</a>
                <a href="#" className="hover:translate-x-1 transition-transform">Hoodies</a>
                <a href="#" className="hover:translate-x-1 transition-transform">Jackets</a>
                <a href="#" className="hover:translate-x-1 transition-transform">Pants</a>
              </div>

              <div className="flex flex-col gap-3 min-w-[120px]">
                <span className="text-[9px] text-gray-400 mb-2 tracking-widest uppercase font-bold">Women</span>
                <a href="#" className="hover:translate-x-1 transition-transform">Tops</a>
                <a href="#" className="hover:translate-x-1 transition-transform">Dresses</a>
                <a href="#" className="hover:translate-x-1 transition-transform">Outerwear</a>
                <a href="#" className="hover:translate-x-1 transition-transform">Skirts</a>
              </div>

              <div className="flex flex-col gap-3 min-w-[120px]">
                <span className="text-[9px] text-gray-400 mb-2 tracking-widest uppercase font-bold">Collection</span>
                <a href="#" className="hover:translate-x-1 transition-transform">New Arrivals</a>
                <a href="#" className="hover:translate-x-1 transition-transform">Best Seller</a>
                <a href="#" className="hover:translate-x-1 transition-transform font-bold">Limited Edition</a>
              </div>
            </div>
          </div>

          <a href="#" className="hover:opacity-50 transition-opacity">Lookbook</a>
          <a href="#" className="hover:opacity-50 transition-opacity">About</a>
        </div>

        <div className="flex items-center gap-6">
          <button className="hover:opacity-50 transition-opacity cursor-pointer">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button className="hidden sm:block hover:opacity-50 transition-opacity cursor-pointer">
            <User size={18} strokeWidth={1.5} />
          </button>
          <button className="hover:opacity-50 transition-opacity cursor-pointer flex items-center gap-2">
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span className="text-[10px] font-bold">(0)</span>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden fixed inset-0 top-20 bg-white z-40 p-8 flex flex-col gap-8 text-sm uppercase tracking-widest"
        >
          <div className="flex flex-col gap-4">
            <p className="text-[10px] text-gray-400">Shop</p>
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">Collections</a>
          </div>
          <a href="#">Lookbook</a>
          <a href="#">About</a>
          <a href="#">Account</a>
        </motion.div>
      )}

      {/* Main Content Area: Split Editorial Layout */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-[calc(100vh-80px)] border-b border-gray-200">
        {/* Left: Editorial Hero */}
        <div className="w-full lg:w-5/12 p-10 md:p-16 lg:p-24 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-200 bg-white">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="h-px w-8 bg-gray-300"></div>
              <span className="text-[10px] tracking-[0.4em] text-gray-400 uppercase font-medium">Season 01 / 2026</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-light tracking-tighter leading-tight uppercase">
              The difference<br /> is what makes<br /> success.
            </h1>
            
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed font-light">
              A curated selection of modern silhouettes designed for timeless versatility and daily comfort.
            </p>
            
            <div className="pt-8">
              <button className="px-12 py-5 bg-[#1A1A1A] text-white text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-gray-800 transition-all hover:px-14 cursor-pointer">
                View Collection
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right: Geometric Grid */}
        <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 bg-gray-50">
          {[
            { title: "Oversized Tee", price: "$45.00", bg: "bg-[#E5E5E5]", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80", label: "TEE" },
            { title: "Core Hoodie", price: "$85.00", bg: "bg-[#DEDEDE]", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80", label: "HOOD" },
            { title: "Straight Pants", price: "$70.00", bg: "bg-[#E0E0E0]", img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80", label: "PANT" },
            { title: "Utility Jacket", price: "$120.00", bg: "bg-[#D6D6D6]", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80", label: "JACK" }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className={`relative group overflow-hidden border-b sm:border-b-0 sm:border-r border-gray-200 aspect-square lg:aspect-auto flex flex-col ${index >= 2 ? 'sm:border-t-0' : ''} ${index % 2 === 1 ? 'sm:border-r-0' : ''}`}
            >
              <div className="flex-1 relative overflow-hidden bg-gray-100">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-[1.5s] ease-out" 
                />
                
                {/* Overlay with large background text from Design HTML */}
                <div className="absolute top-6 left-6 z-10 pointer-events-none">
                  <span className="text-6xl md:text-8xl font-black text-white opacity-40 uppercase">
                    {item.label}
                  </span>
                </div>

                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="p-8 bg-white border-t border-gray-100 flex justify-between items-end">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-1">{item.title}</p>
                  <p className="text-[10px] text-gray-500 group-hover:text-black transition-colors duration-300">{item.price}</p>
                </div>
                <button className="text-[9px] uppercase tracking-widest font-bold border-b border-black pb-0.5 opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0 duration-300">
                  Quick Add
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Campaign Section */}
      <section className="relative h-[80vh] border-b border-gray-200 overflow-hidden flex items-center justify-center">
        <motion.div
          style={{ scrollBehavior: 'smooth' }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=85"
            alt="Campaign Large"
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>
        
        <div className="relative z-10 text-center text-white space-y-4 px-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[11px] tracking-[0.6em] uppercase font-bold"
          >
            The Black Series
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-6xl font-light tracking-tighter uppercase"
          >
            Noir Collection
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="h-px w-24 bg-white/40 mx-auto mt-8"
          />
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 px-8 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 border-b border-gray-200">
        <div className="space-y-4">
          <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase">Ethical Craft</h4>
          <p className="text-xs text-gray-500 leading-relaxed max-w-[280px]">
            We partner with small-scale manufacturers who prioritize fair wages and exceptional quality over mass production.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase">Global Logistics</h4>
          <p className="text-xs text-gray-500 leading-relaxed max-w-[280px]">
            Carbon-neutral shipping available worldwide. Your collection arrives in 100% recycled biodegradable packaging.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase">Support</h4>
          <p className="text-xs text-gray-500 leading-relaxed max-w-[280px]">
            Our concierge team is available 24/7. Reach out via live chat or email for personalized sizing advice.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-8 md:px-12 py-16 bg-white border-t border-gray-100 italic-none">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0 mb-16">
          <div className="space-y-6">
            <div className="text-xl font-bold tracking-[0.5em] uppercase">CATAFAMJ</div>
            <p className="text-[10px] tracking-widest text-gray-400 max-w-xs leading-loose uppercase">
              Founded on the principles of utility, geometry, and timelessness. Based in London, shipping worldwide.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-24">
            <div className="flex flex-col gap-3 text-[10px] tracking-widest uppercase">
              <span className="text-black font-bold mb-2">Navigation</span>
              <a href="#" className="text-gray-400 hover:text-black transition-colors">Shop All</a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors">Men's</a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors">Women's</a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors">Sale</a>
            </div>
            <div className="flex flex-col gap-3 text-[10px] tracking-widest uppercase">
              <span className="text-black font-bold mb-2">Connect</span>
              <a href="#" className="text-gray-400 hover:text-black transition-colors flex items-center gap-2">
                <Instagram size={12} /> Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors flex items-center gap-2">
                <Twitter size={12} /> Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors flex items-center gap-2">
                <Mail size={12} /> Newsletter
              </a>
            </div>
            <div className="hidden md:flex flex-col gap-3 text-[10px] tracking-widest uppercase">
              <span className="text-black font-bold mb-2">Legal</span>
              <a href="#" className="text-gray-400 hover:text-black transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors">Returns</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-gray-100 gap-6 md:gap-0">
          <div className="text-[9px] tracking-[0.2em] uppercase opacity-40 italic">Minimal / Modern / Timeless</div>
          <div className="text-[9px] opacity-40 uppercase tracking-[0.3em]">&copy; 2026 CATAFAMJ STUDIOS. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-4 opacity-40">
            <div className="h-4 w-6 bg-gray-200 rounded-sm"></div>
            <div className="h-4 w-6 bg-gray-200 rounded-sm"></div>
            <div className="h-4 w-6 bg-gray-200 rounded-sm"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

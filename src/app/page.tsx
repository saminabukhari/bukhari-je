"use client";

import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, Instagram, Facebook, Star, ArrowRight } from 'lucide-react';

export default function CrystalStore() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Sample Data for Crystal Decor
  const products = [
    { id: 1, name: "Amethyst Geode Cluster", price: "120", image: "https://images.unsplash.com/photo-1551048632-24e54783f9f6?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Rose Quartz Healing Sphere", price: "85", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Clear Quartz Point", price: "45", image: "https://images.unsplash.com/photo-1567696153598-5313f6d1522e?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Celestial Fluorite Tower", price: "95", image: "https://images.unsplash.com/photo-1599707334391-7d22f70248e1?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="min-h-screen bg-[#FCFBFA] text-[#2D2D2D] font-sans">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <h1 className="text-2xl font-light tracking-[0.2em] uppercase">Luminous Crystals</h1>
          
          <div className="hidden md:flex space-x-10 text-sm tracking-widest uppercase text-stone-500">
            <a href="#" className="hover:text-black transition">Home</a>
            <a href="#" className="hover:text-black transition">Collection</a>
            <a href="#" className="hover:text-black transition">Our Story</a>
            <a href="#" className="hover:text-black transition">Contact</a>
          </div>

          <div className="flex items-center space-x-6">
            <Search size={20} className="cursor-pointer hover:text-stone-400" />
            <div className="relative cursor-pointer" onClick={() => setCartCount(cartCount + 1)}>
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-stone-800 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515405295579-ba7b45403062?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-90 scale-105"
            alt="Luxury Interior"
          />
          <div className="absolute inset-0 .bg-gradient-to-b from-white/20 to-[#FCFBFA]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl">
          <span className="text-xs tracking-[0.4em] uppercase mb-4 block text-stone-600">Elevate Your Space</span>
          <h2 className="text-5xl md:text-7xl font-light italic mb-8 tracking-tight">Ethereal Elegance</h2>
          <p className="text-lg text-stone-600 mb-10 leading-relaxed font-light">
            Hand-selected crystal masterpieces designed to bring peace, clarity, and luxury to your home decoration.
          </p>
          <button className="border border-stone-800 px-10 py-4 text-sm tracking-widest uppercase hover:bg-stone-800 hover:text-white transition-all duration-500">
            Shop Collection
          </button>
        </div>
      </section>

      {/* --- PRODUCT GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h3 className="text-3xl font-light mb-2">Featured Pieces</h3>
            <div className="h-px w-20 bg-stone-800"></div>
          </div>
          <a href="#" className="text-sm tracking-widest uppercase flex items-center group">
            View All <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5/] overflow-hidden bg-stone-100 mb-6">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <button 
                  className="absolute bottom-0 w-full py-4 bg-white/90 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-xs tracking-widest uppercase font-medium"
                  onClick={() => setCartCount(cartCount + 1)}
                >
                  Add to Cart
                </button>
              </div>
              <h4 className="text-sm tracking-wide mb-1 uppercase font-light">{item.name}</h4>
              <p className="text-stone-500 font-medium">${item.price}.00</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- BRAND FOOTER --- */}
      <footer className="bg-stone-50 border-t border-stone-200 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
          <div>
            <h1 className="text-xl font-light tracking-widest uppercase mb-6">Luminous</h1>
            <p className="text-sm text-stone-500 leading-relaxed font-light">
              Crafting serene environments through the timeless beauty of natural crystals. Each piece is unique, just like your home.
            </p>
          </div>
          <div className="flex flex-col space-y-4">
            <h5 className="text-xs tracking-widest uppercase font-bold text-stone-400">Navigation</h5>
            <a href="#" className="text-sm hover:underline">Shipping & Returns</a>
            <a href="#" className="text-sm hover:underline">Care Guide</a>
            <a href="#" className="text-sm hover:underline">Wholesale</a>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h5 className="text-xs tracking-widest uppercase font-bold text-stone-400 mb-6">Follow Our Journey</h5>
            <div className="flex space-x-6">
              <Instagram size={20} className="hover:text-stone-400 cursor-pointer" />
              <Facebook size={20} className="hover:text-stone-400 cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="text-center pt-20 text-[10px] tracking-[0.3em] uppercase text-stone-400">
          © 2026 Luminous Crystal Decor Boutique
        </div>
      </footer>

    </div>
  );
}
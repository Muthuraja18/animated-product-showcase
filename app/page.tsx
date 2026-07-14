"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Minus, 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  ShoppingBag 
} from "lucide-react";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showCartNotification, setShowCartNotification] = useState(false);

  const product = products[currentIndex];

  // Set CSS variables globally for background and theme matching
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--product-theme-color", product.themeColor);
    root.style.setProperty("--product-gradient", product.gradient);
    
    // Smooth reset scroll position to top
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [currentIndex, product]);

  const handleNext = () => {
    setQuantity(1);
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const handlePrev = () => {
    setQuantity(1);
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const jumpToFlavor = (index: number) => {
    setQuantity(1);
    setCurrentIndex(index);
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + quantity);
    setShowCartNotification(true);
    setTimeout(() => setShowCartNotification(false), 3000);
  };

  const nextProduct = products[(currentIndex + 1) % products.length];

  return (
    <div className="relative min-h-screen text-white select-none">
      {/* Navbar overlay */}
      <Navbar />

      {/* Floating Cart Indicator */}
      <motion.div 
        className="fixed top-24 right-6 z-40 bg-black/30 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg"
        animate={{ scale: showCartNotification ? [1, 1.15, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        <ShoppingBag className="w-5 h-5 text-orange-400" />
        <span className="font-bold text-sm">{cartCount} items</span>
      </motion.div>

      {/* Left / Right Fixed Arrow Navigation */}
      <div className="fixed inset-y-0 left-4 right-4 flex items-center justify-between pointer-events-none z-40">
        <button
          onClick={handlePrev}
          className="pointer-events-auto w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/20 hover:bg-black/40 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
          aria-label="Previous Flavor"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 h-8 group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <button
          onClick={handleNext}
          className="pointer-events-auto w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/20 hover:bg-black/40 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
          aria-label="Next Flavor"
        >
          <ChevronRight className="w-6 h-6 md:w-8 h-8 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Fixed Bottom Center Pill Menu */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/10 px-3 py-2 rounded-full shadow-2xl">
          {products.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => jumpToFlavor(idx)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                currentIndex === idx
                  ? "bg-white text-gray-900 shadow-lg scale-105"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.name.split(" ")[1] || item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Page Content Animation Orchestrator */}
      <AnimatePresence mode="wait">
        <motion.main
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full"
        >
          {/* Scroll sequence container */}
          <ProductBottleScroll product={product} />

          {/* Details & Specs Section */}
          <section id="details" className="relative z-30 bg-black/45 backdrop-blur-sm border-t border-white/5 py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Visual details */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="flex flex-col gap-6"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-orange-400" />
                  <span className="text-sm font-bold tracking-widest text-orange-400 uppercase">
                    Uncompromising Quality
                  </span>
                </div>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                  {product.detailsSection.title}
                </h3>
                <p className="text-base md:text-lg text-white/70 leading-relaxed">
                  {product.detailsSection.description}
                </p>
                <div className="h-[1px] bg-white/10 my-4" />
                <div className="grid grid-cols-3 gap-6">
                  {product.stats.map((stat, i) => (
                    <div 
                      key={i} 
                      className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors"
                    >
                      <span className="text-2xl md:text-3xl font-black text-white">{stat.val}</span>
                      <span className="text-[10px] md:text-xs uppercase tracking-wider text-white/50 mt-1 font-semibold">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right Column: Processing details */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-md flex flex-col gap-6"
              >
                <h4 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  {product.freshnessSection.title}
                </h4>
                <p className="text-sm md:text-base text-white/70 leading-relaxed">
                  {product.freshnessSection.description}
                </p>
                <ul className="flex flex-col gap-4 mt-4">
                  {product.buyNowSection.processingParams.map((param, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm font-semibold text-white/80">
                      <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                        ✓
                      </div>
                      {param}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </section>

          {/* Buy Now Section */}
          <section id="shop" className="relative z-30 bg-black/60 border-t border-white/5 py-24 px-6 md:px-12 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl w-full bg-gradient-to-br from-white/10 to-white/5 border border-white/15 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row gap-12 justify-between items-center shadow-2xl relative overflow-hidden"
            >
              {/* Background gradient orb */}
              <div 
                className="absolute -top-24 -left-24 w-64 h-64 rounded-full blur-3xl opacity-20"
                style={{ backgroundColor: product.themeColor }}
              />

              <div className="flex flex-col gap-4 flex-1">
                <span className="text-xs font-bold tracking-widest text-orange-400 uppercase">
                  Available Now
                </span>
                <h3 className="text-4xl md:text-5xl font-black tracking-tight">{product.name}</h3>
                <p className="text-white/70 text-sm md:text-base max-w-md leading-relaxed">
                  Experience pure fruit vitality cold-pressed to absolute perfection. 100% natural, shipped chilled.
                </p>
                <div className="flex items-baseline gap-2 mt-4">
                  <span className="text-4xl font-black text-white">{product.buyNowSection.price}</span>
                  <span className="text-xs text-white/50 font-medium">{product.buyNowSection.unit}</span>
                </div>
              </div>

              <div className="flex flex-col gap-6 w-full md:w-auto items-stretch md:items-center">
                {/* Quantity selector */}
                <div className="flex items-center justify-between md:justify-center gap-4 bg-black/30 border border-white/10 rounded-xl p-2">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-lg hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 rounded-lg hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Checkout button */}
                <motion.button
                  onClick={handleAddToCart}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full md:w-56 py-4 rounded-xl text-center font-bold text-gray-900 bg-white hover:bg-orange-500 hover:text-white shadow-lg transition-all duration-300 cursor-pointer"
                >
                  Add to Cart
                </motion.button>

                {/* Delivery and Return Policy */}
                <div className="flex flex-col gap-3 mt-2 text-[11px] md:text-xs text-white/50 max-w-xs text-center md:text-left">
                  <div className="flex gap-2 items-start justify-center md:justify-start">
                    <Truck className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>{product.buyNowSection.deliveryPromise}</span>
                  </div>
                  <div className="flex gap-2 items-start justify-center md:justify-start">
                    <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>{product.buyNowSection.returnPolicy}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Large Slanted-Edge CTA at Bottom */}
          <section className="relative z-30 bg-black/25 flex items-center justify-center overflow-hidden">
            <button
              onClick={handleNext}
              className="w-full py-32 bg-gradient-to-r from-orange-600/20 to-pink-600/20 hover:from-orange-500/35 hover:to-pink-500/35 border-y border-white/5 cursor-pointer relative group flex flex-col items-center justify-center gap-4 transition-all duration-500 overflow-hidden"
              style={{
                clipPath: "polygon(0 8%, 100% 0, 100% 92%, 0 100%)",
              }}
            >
              {/* Overlay pulse */}
              <div 
                className="absolute inset-0 bg-cover bg-center mix-blend-color-burn opacity-10 group-hover:scale-105 transition-transform duration-1000"
                style={{ backgroundImage: `url(${nextProduct.folderPath}/1.webp)` }}
              />
              <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/50 group-hover:text-white/80 transition-colors">
                Continue the Journey
              </span>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white/90 group-hover:scale-105 group-hover:text-white transition-all duration-500 flex items-center gap-4">
                Next Flavor
                <ChevronRight className="w-12 h-12 md:w-20 md:h-20 group-hover:translate-x-2 transition-transform" />
              </h2>
              <span className="text-lg md:text-xl font-medium tracking-wide text-orange-400 group-hover:text-orange-300 transition-colors">
                Discover {nextProduct.name}
              </span>
            </button>
          </section>
        </motion.main>
      </AnimatePresence>

      {/* Footer component */}
      <Footer />
    </div>
  );
}

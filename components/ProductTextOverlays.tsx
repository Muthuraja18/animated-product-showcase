"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  scrollYProgress: MotionValue<number>;
  product: Product;
}

export default function ProductTextOverlays({ scrollYProgress, product }: ProductTextOverlaysProps) {
  // Section 1: Hero title & sub-name (0% -> 22% scroll)
  const opacity1 = useTransform(scrollYProgress, [0, 0.08, 0.16, 0.22], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.08, 0.16, 0.22], [0, 0, -50, -50]);

  // Section 2: Flavor detail section (18% -> 45% scroll)
  const opacity2 = useTransform(scrollYProgress, [0.18, 0.25, 0.38, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.18, 0.25, 0.38, 0.45], [50, 0, 0, -50]);

  // Section 3: Vitamin / Nutrients section (43% -> 70% scroll)
  const opacity3 = useTransform(scrollYProgress, [0.43, 0.5, 0.63, 0.7], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.43, 0.5, 0.63, 0.7], [50, 0, 0, -50]);

  // Section 4: Concluding tagline section (68% -> 100% scroll)
  const opacity4 = useTransform(scrollYProgress, [0.68, 0.75, 0.9, 0.98], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.68, 0.75, 0.9, 0.98], [50, 0, 0, -50]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full h-full relative">
        {/* Section 1: Hero Section */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-y-0 left-6 md:left-12 flex flex-col justify-center max-w-xl text-left"
        >
          <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/60 mb-2">
            Introducing
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white drop-shadow-md">
            {product.section1.title}
          </h1>
          <p className="text-lg md:text-2xl font-medium text-white/80 mt-4 leading-relaxed max-w-sm drop-shadow-sm">
            {product.section1.subtitle}
          </p>
        </motion.div>

        {/* Section 2: Bursting detail */}
        <motion.div
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-y-0 right-6 md:right-12 flex flex-col justify-center max-w-md text-right ml-auto"
        >
          <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/60 mb-2">
            The Ingredients
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white drop-shadow-sm">
            {product.section2.title}
          </h2>
          <p className="text-sm md:text-lg text-white/80 mt-4 leading-relaxed">
            {product.section2.subtitle}
          </p>
        </motion.div>

        {/* Section 3: Vitamin packed */}
        <motion.div
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-y-0 left-6 md:left-12 flex flex-col justify-center max-w-md text-left"
        >
          <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/60 mb-2">
            Nutritional Power
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white drop-shadow-sm">
            {product.section3.title}
          </h2>
          <p className="text-sm md:text-lg text-white/80 mt-4 leading-relaxed">
            {product.section3.subtitle}
          </p>
        </motion.div>

        {/* Section 4: Made from fruit */}
        <motion.div
          style={{ opacity: opacity4, y: y4 }}
          className="absolute inset-0 flex flex-col items-center justify-center max-w-2xl mx-auto text-center px-4"
        >
          <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/60 mb-2">
            Our Promise
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-white drop-shadow-md">
            {product.section4.title}
          </h2>
          <p className="text-lg text-white/85 mt-4 max-w-md leading-relaxed drop-shadow-sm">
            Pure, uncompromised flavor pressed under extreme high pressure. Never cooked. Never diluted.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

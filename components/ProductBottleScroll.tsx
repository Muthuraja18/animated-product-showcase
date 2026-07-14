"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface ProductBottleScrollProps {
  product: Product;
}

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Track scrolling status for hybrid Autoplay/Scrub logic
  const isScrollingRef = useRef<boolean>(false);
  const lastScrollTimeRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Check screen size for responsive transforms
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Responsive animations: shift bottle left/right on desktop to frame typography
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1.0], [1, 0.85, 0.85, 0.95, 0.75]);
  const xVal = useTransform(
    scrollYProgress,
    [0, 0.2, 0.45, 0.7, 0.9, 1.0],
    [0, -180, 180, -180, 0, 0]
  );
  const x = isMobile ? 0 : xVal;

  // Render function for Canvas
  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Get display size
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const displayWidth = rect.width;
    const displayHeight = rect.height;

    // Set internal size to match High-DPI screens if not set
    const targetWidth = displayWidth * dpr;
    const targetHeight = displayHeight * dpr;

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    // Clear ctx state and scale to match display
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Calculate aspect ratios for "contain" fit
    const imgWidth = img.width;
    const imgHeight = img.height;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = displayWidth / displayHeight;

    let drawWidth = displayWidth;
    let drawHeight = displayHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      // Image is wider than canvas
      drawWidth = displayWidth;
      drawHeight = displayWidth / imgRatio;
      offsetY = (displayHeight - drawHeight) / 2;
    } else {
      // Image is taller than canvas
      drawHeight = displayHeight;
      drawWidth = displayHeight * imgRatio;
      offsetX = (displayWidth - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Image preloading logic
  useEffect(() => {
    setIsLoading(true);
    setLoadProgress(0);
    imagesRef.current = [];
    currentFrameRef.current = 0;

    let loadedCount = 0;
    const totalFrames = 120;
    let isMounted = true;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `${product.folderPath}/${i}.webp`;
      
      img.onload = () => {
        if (!isMounted) return;
        imagesRef.current[i - 1] = img;
        loadedCount++;
        
        // Calculate progress percentage
        setLoadProgress(Math.round((loadedCount / totalFrames) * 100));

        // Draw first frame immediately once loaded for fast initial content paint
        if (i === 1) {
          renderFrame(0);
        }

        if (loadedCount === totalFrames) {
          setIsLoading(false);
          renderFrame(currentFrameRef.current);
        }
      };

      img.onerror = () => {
        if (!isMounted) return;
        loadedCount++;
        if (loadedCount === totalFrames) {
          setIsLoading(false);
        }
      };
    }

    // Handle initial resize/render once images start loading
    const handleResize = () => {
      if (imagesRef.current.length > 0) {
        renderFrame(currentFrameRef.current);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
    };
  }, [product]);

  // Bind scroll progress to frame calculation (active scrolling mode)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isLoading || imagesRef.current.length === 0) return;
    
    // Mark as active scrolling
    isScrollingRef.current = true;
    lastScrollTimeRef.current = performance.now();
    
    // Map progress (0 to 1) to frame index (0 to 119)
    const frameIndex = Math.min(119, Math.floor(latest * 120));
    
    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      renderFrame(frameIndex);
    }
  });

  // Hybrid Autoplay (video style) loop when user is not scrolling
  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();
    const fps = 30;
    const interval = 1000 / fps;

    const animate = (time: number) => {
      // Resume autoplay after 500ms of scrolling inactivity
      if (isScrollingRef.current && time - lastScrollTimeRef.current > 500) {
        isScrollingRef.current = false;
      }

      if (!isScrollingRef.current) {
        const delta = time - lastTime;
        if (delta >= interval) {
          // Increment frame index continuously (autoplay video style)
          currentFrameRef.current = (currentFrameRef.current + 1) % 120;
          renderFrame(currentFrameRef.current);
          lastTime = time - (delta % interval);
        }
      } else {
        // Update lastTime during scrolling to avoid jumps when resuming
        lastTime = time;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    if (!isLoading) {
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isLoading, product]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full">
      {/* Sticky container for screen height */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Canvas wrapper with motion transforms */}
        <motion.div
          style={{ x, scale }}
          className="relative w-full h-full max-w-5xl max-h-[85vh] flex items-center justify-center px-4"
        >
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white gap-4 bg-transparent backdrop-blur-md">
              <div className="w-12 h-12 border-4 border-white/20 border-t-orange-500 rounded-full animate-spin"></div>
              <p className="text-xs font-bold tracking-widest uppercase text-white/80">
                Loading Flavor ({loadProgress}%)
              </p>
            </div>
          )}
          <canvas
            ref={canvasRef}
            className="w-full h-full max-w-full max-h-full block pointer-events-none z-10"
          />
        </motion.div>

        {/* Text Overlays mapped to same scroll progress */}
        <ProductTextOverlays scrollYProgress={scrollYProgress} product={product} />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import {
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface ProductBottleScrollProps {
  product: Product;
}

export default function ProductBottleScroll({
  product,
}: ProductBottleScrollProps) {

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const TOTAL_FRAMES = 120;

  /*
    Scroll Progress
  */

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: [
      "start start",
      "end start",
    ],
  });

  /*
    Draw current frame
  */

  const renderFrame = (index: number) => {

    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const img = imagesRef.current[index];

    if (!img) return;

    const dpr = window.devicePixelRatio || 1;

    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(
      dpr,
      0,
      0,
      dpr,
      0,
      0
    );

    ctx.clearRect(
      0,
      0,
      rect.width,
      rect.height
    );

    /*
      Cover entire hero
    */

    const scale = Math.max(
      rect.width / img.width,
      rect.height / img.height
    );

    const width = img.width * scale;
    const height = img.height * scale;

    const x = (rect.width - width) / 2;
    const y = (rect.height - height) / 2;

    ctx.drawImage(
      img,
      x,
      y,
      width,
      height
    );

  };

  /*
    Load all frames
  */

  useEffect(() => {

    setIsLoading(true);
    setLoadProgress(0);

    imagesRef.current = [];
    currentFrameRef.current = 0;

    let loaded = 0;
    let mounted = true;

    for (
      let i = 1;
      i <= TOTAL_FRAMES;
      i++
    ) {

      const img = new Image();

      img.src = `${product.folderPath}/${i}.webp`;

      img.onload = () => {

        if (!mounted) return;

        imagesRef.current[i - 1] = img;

        loaded++;

        setLoadProgress(
          Math.round(
            (loaded / TOTAL_FRAMES) * 100
          )
        );

        if (i === 1) {
          renderFrame(0);
        }

        if (loaded === TOTAL_FRAMES) {

          setIsLoading(false);

          renderFrame(0);

        }

      };

      img.onerror = () => {

        loaded++;

        if (loaded === TOTAL_FRAMES) {
          setIsLoading(false);
        };

      };

    }

    const resize = () => {

      renderFrame(
        currentFrameRef.current
      );

    };

    window.addEventListener(
      "resize",
      resize
    );

    return () => {

      mounted = false;

      window.removeEventListener(
        "resize",
        resize
      );

    };

  }, [product]);
    /*
    Scroll controls animation
    (NO AUTOPLAY)
  */

  useMotionValueEvent(
    scrollYProgress,
    "change",
    (progress) => {

      if (
        isLoading ||
        imagesRef.current.length === 0
      ) {
        return;
      }

      const frame = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(
          0,
          Math.floor(
            progress * (TOTAL_FRAMES - 1)
          )
        )
      );

      if (
        frame !== currentFrameRef.current
      ) {

        currentFrameRef.current = frame;

        requestAnimationFrame(() => {
          renderFrame(frame);
        });

      }

    }
  );

  /*
    Initial frame
  */

  useEffect(() => {

    if (
      !isLoading &&
      imagesRef.current.length > 0
    ) {

      renderFrame(0);

    }

  }, [isLoading]);

  /*
    NOTE

    ✔ No automatic playback
    ✔ Scroll Down  -> Next Frames
    ✔ Scroll Up    -> Previous Frames
    ✔ Stop Scroll  -> Stop Animation

    Exactly like Apple / Shopify.
  */
   return (

    <section
      ref={containerRef}
      className="
        relative
        h-[500vh]
        w-full
      "
    >

      {/* Sticky Hero */}

      <div
        className="
          sticky
          top-0
          h-screen
          w-full
          overflow-hidden
          bg-transparent
        "
      >

        {/* Loading */}

        {isLoading && (

          <div
            className="
              absolute
              inset-0
              z-50
              flex
              flex-col
              items-center
              justify-center
              gap-4
              bg-black/40
              backdrop-blur-md
            "
          >

            <div
              className="
                w-12
                h-12
                rounded-full
                border-4
                border-white/20
                border-t-orange-500
                animate-spin
              "
            />

            <p
              className="
                text-xs
                uppercase
                tracking-[0.35em]
                text-white
              "
            >
              Loading {loadProgress}%
            </p>

          </div>

        )}

        {/* Background Canvas */}

        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
          "
        >

          <canvas
            ref={canvasRef}
            className="
              w-full
              h-full
              pointer-events-none
              select-none
            "
          />

        </div>

        {/* Left Content */}

        <div
          className="
            absolute
            inset-0
            z-20
            max-w-7xl
            mx-auto
            px-8
            md:px-16
            flex
            items-center
          "
        >

          <div
            className="
              w-full
              md:w-[420px]
              lg:w-[520px]
            "
          >

            <ProductTextOverlays
              product={product}
              scrollYProgress={scrollYProgress}
            />

          </div>

        </div>

      </div>

    </section>

  );

}

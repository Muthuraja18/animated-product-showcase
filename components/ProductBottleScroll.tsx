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
  const currentFrameRef = useRef(0);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const TOTAL_FRAMES = 120;


  /*
    Scroll Progress
  */

  const {
    scrollYProgress
  } = useScroll({

    target: containerRef,

    offset: [
      "start start",
      "end start",
    ],

  });


  /*
    Canvas Frame Renderer
  */

  const renderFrame = (
    frame:number
  ) => {

    if (
      typeof window === "undefined"
    ) return;


    const canvas =
      canvasRef.current;


    if (!canvas) return;


    const ctx =
      canvas.getContext("2d");


    if (!ctx) return;


    const image =
      imagesRef.current[frame];


    if (!image) return;


    const rect =
      canvas.getBoundingClientRect();


    const dpr =
      Math.min(
        window.devicePixelRatio || 1,
        2
      );


    canvas.width =
      rect.width * dpr;


    canvas.height =
      rect.height * dpr;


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


    const isMobile =
      window.innerWidth < 768;


    const scale = isMobile
      ? Math.max(
          rect.width / image.width,
          rect.height / image.height
        ) * 1.08
      :
        Math.max(
          rect.width / image.width,
          rect.height / image.height
        );


    const width =
      image.width * scale;


    const height =
      image.height * scale;


    const x =
      (rect.width - width) / 2;


    const y =
      (rect.height - height) / 2;



    ctx.drawImage(
      image,
      x,
      y,
      width,
      height
    );

  };



  /*
    Load Image Sequence
  */

  useEffect(() => {


    if (
      typeof window === "undefined"
    ) return;


    setIsLoading(true);
    setLoadProgress(0);


    imagesRef.current = [];
    currentFrameRef.current = 0;


    let loaded = 0;

    let mounted = true;



    for(
      let i = 1;
      i <= TOTAL_FRAMES;
      i++
    ){

      const img =
        new Image();


      img.src =
        `${product.folderPath}/${i}.webp`;


      img.decoding =
        "async";


      img.draggable =
        false;



      img.onload = () => {


        if(!mounted)
          return;



        imagesRef.current[i-1] =
          img;



        loaded++;



        setLoadProgress(
          Math.round(
            (loaded / TOTAL_FRAMES) * 100
          )
        );



        if(i === 1){

          renderFrame(0);

        }



        if(
          loaded === TOTAL_FRAMES
        ){

          setIsLoading(false);

          renderFrame(0);

        }

      };




      img.onerror = () => {


        loaded++;


        if(
          loaded === TOTAL_FRAMES
        ){

          setIsLoading(false);

        }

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


  },[
    product.folderPath
  ]);





  /*
    Scroll Frame Control
  */


  useMotionValueEvent(
    scrollYProgress,
    "change",
    (progress)=>{


      if(
        isLoading ||
        imagesRef.current.length !== TOTAL_FRAMES
      ){
        return;
      }



      const frame =
        Math.round(
          progress *
          (TOTAL_FRAMES - 1)
        );



      if(
        frame === currentFrameRef.current
      ){
        return;
      }



      currentFrameRef.current =
        frame;



      renderFrame(frame);


    }
  );






  /*
    First Render
  */


  useEffect(()=>{


    if(
      !isLoading &&
      imagesRef.current.length === TOTAL_FRAMES
    ){

      renderFrame(0);

    }


  },[
    isLoading
  ]);






  /*
    Visibility Optimization
  */


  useEffect(()=>{


    const handleVisibility = ()=>{


      if(
        document.visibilityState === "visible"
      ){

        renderFrame(
          currentFrameRef.current
        );

      }

    };



    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );



    return()=>{


      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );


    };


  },[]);







  return (

    <section
      ref={containerRef}
      className="
        relative
        h-[500vh]
        md:h-[650vh]
        lg:h-[700vh]
        w-full
      "
    >


      <div
        className="
          sticky
          top-0
          h-screen
          w-full
          overflow-hidden
        "
      >



        {
          isLoading && (

          <div
            className="
              absolute
              inset-0
              z-[100]
              flex
              flex-col
              items-center
              justify-center
              bg-black/50
              backdrop-blur-md
            "
          >

            <div
              className="
                w-14
                h-14
                rounded-full
                border-4
                border-white/20
                border-t-orange-500
                animate-spin
              "
            />

            <p
              className="
                mt-5
                text-white
                uppercase
                tracking-[0.4em]
                text-xs
              "
            >

              Loading {loadProgress}%

            </p>

          </div>

          )
        }





        <canvas
          ref={canvasRef}
          className="
            absolute
            inset-0
            w-full
            h-full
            pointer-events-none
          "
        />





        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-black/35
            via-transparent
            to-transparent
            z-10
          "
        />





        <div
          className="
            relative
            z-20
            h-full
            max-w-7xl
            mx-auto
            px-6
            md:px-12
            lg:px-16
            flex
            items-center
          "
        >

          <div
            className="
              w-full
              max-w-[520px]
              text-center
              md:text-left
              mx-auto
              md:mx-0
            "
          >

            <ProductTextOverlays
              product={product}
              scrollYProgress={scrollYProgress}
            />

          </div>

        </div>





        <div
          className="
            absolute
            bottom-10
            left-1/2
            -translate-x-1/2
            z-30
            text-white/80
            animate-bounce
            flex
            flex-col
            items-center
          "
        >

          <span
            className="
              text-[10px]
              uppercase
              tracking-[0.35em]
            "
          >
            Scroll
          </span>


          <svg
            className="
              mt-2
              w-5
              h-5
            "
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="
              M19 14l-7 7-7-7
              M12 21V3
              "
            />

          </svg>


        </div>



      </div>


    </section>

  );

}

"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";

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
  const animationRef = useRef<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);


  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: [
      "start start",
      "end start"
    ],
  });



  /*
    Draw frame on canvas
  */
  const renderFrame = (index:number)=>{

    const canvas = canvasRef.current;

    if(!canvas) return;


    const ctx = canvas.getContext("2d");

    if(!ctx) return;


    const img = imagesRef.current[index];

    if(!img) return;



    const dpr =
      window.devicePixelRatio || 1;


    const rect =
      canvas.getBoundingClientRect();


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



    // Keep image centered

    const scale =
      Math.min(
        rect.width / img.width,
        rect.height / img.height
      );


    const width =
      img.width * scale;


    const height =
      img.height * scale;


    const x =
      (rect.width - width) / 2;


    const y =
      (rect.height - height) / 2;



    ctx.drawImage(
      img,
      x,
      y,
      width,
      height
    );

  };





  /*
    Load all animation frames
  */
  useEffect(()=>{


    setIsLoading(true);
    setLoadProgress(0);

    imagesRef.current=[];
    currentFrameRef.current=0;


    const totalFrames = 120;

    let loaded = 0;

    let mounted = true;



    for(
      let i=1;
      i<=totalFrames;
      i++
    ){

      const img = new Image();


      img.src =
        `${product.folderPath}/${i}.webp`;



      img.onload = ()=>{


        if(!mounted) return;


        imagesRef.current[i-1]=img;


        loaded++;


        setLoadProgress(
          Math.round(
            (loaded / totalFrames) * 100
          )
        );



        if(i===1){

          renderFrame(0);

        }



        if(
          loaded === totalFrames
        ){

          setIsLoading(false);

          renderFrame(0);

        }


      };



      img.onerror=()=>{

        loaded++;


        if(
          loaded === totalFrames
        ){

          setIsLoading(false);

        }

      };


    }



    const resize=()=>{

      renderFrame(
        currentFrameRef.current
      );

    };


    window.addEventListener(
      "resize",
      resize
    );



    return()=>{

      mounted=false;

      window.removeEventListener(
        "resize",
        resize
      );

    };


  },[product]);






  /*
    Automatic video playback
  */
  useEffect(()=>{


    if(isLoading) return;


    let lastTime =
      performance.now();


    const fps = 30;

    const interval =
      1000 / fps;



    const animate=(time:number)=>{


      const delta =
        time-lastTime;



      if(delta >= interval){


        currentFrameRef.current =
          (currentFrameRef.current + 1) % 120;



        renderFrame(
          currentFrameRef.current
        );


        lastTime =
          time - (delta % interval);

      }



      animationRef.current =
        requestAnimationFrame(
          animate
        );

    };



    animationRef.current =
      requestAnimationFrame(
        animate
      );



    return()=>{


      if(animationRef.current){

        cancelAnimationFrame(
          animationRef.current
        );

      }

    };


  },[isLoading]);






  return (

    <div
      ref={containerRef}
      className="
        relative
        h-[250vh]
        w-full
      "
    >


      <div
        className="
          sticky
          top-0
          h-screen
          w-full
          flex
          items-center
          justify-center
          overflow-hidden
        "
      >



        {
          isLoading && (

            <div
              className="
                absolute
                inset-0
                z-20
                flex
                flex-col
                items-center
                justify-center
                gap-4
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
                  tracking-widest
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
            w-[80vw]
            h-[80vh]
            max-w-[700px]
            pointer-events-none
          "
        />



        <ProductTextOverlays
          scrollYProgress={
            scrollYProgress
          }
          product={product}
        />



      </div>


    </div>

  );

}

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);


  useEffect(() => {

    const handleScroll = () => {

      setScrolled(window.scrollY > 50);

    };


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);



  const links = [
    {
      name:"Our Story",
      href:"#details"
    },
    {
      name:"The Process",
      href:"#process"
    },
    {
      name:"Shop",
      href:"#shop"
    }
  ];



  return (

    <motion.nav

      initial={{
        y:-100,
        opacity:0
      }}

      animate={{
        y:0,
        opacity:1
      }}

      transition={{
        duration:0.8,
        ease:[0.16,1,0.3,1]
      }}


      className={`
        fixed
        top-0
        left-0
        right-0
        z-50

        transition-all
        duration-300

        border-b

        ${
          scrolled
          ?
          "bg-black/30 backdrop-blur-xl border-white/10 py-3"
          :
          "bg-transparent border-transparent py-5"
        }
      `}

    >



      <div

        className="
          max-w-7xl
          mx-auto

          px-4
          sm:px-6
          md:px-12

          flex
          items-center
          justify-between
        "

      >




        {/* LOGO */}


        <a

          href="#"

          className="
            flex
            items-center
            gap-2
            sm:gap-3
          "

        >


          <div

            className="
              w-9
              h-9

              sm:w-10
              sm:h-10

              rounded-xl

              bg-gradient-to-tr
              from-orange-400
              to-pink-500

              flex
              items-center
              justify-center

              shadow-lg
            "

          >

            <svg

              className="
                w-5
                h-5

                sm:w-6
                sm:h-6

                text-white
              "

              viewBox="0 0 24 24"

              fill="none"

              stroke="currentColor"

              strokeWidth="2.5"

              strokeLinecap="round"

              strokeLinejoin="round"

            >

              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>

            </svg>


          </div>





          <span

            className="
              text-lg
              sm:text-xl
              md:text-2xl

              font-extrabold

              tracking-tight

              bg-clip-text

              text-transparent

              bg-gradient-to-r

              from-orange-400

              to-pink-500
            "

          >

            MuthuFrame AI

          </span>


        </a>







        {/* DESKTOP MENU */}


        <div

          className="
            hidden
            md:flex

            items-center

            gap-8

            text-sm

            font-medium

            text-white/80
          "

        >


          {
            links.map(
              (item)=>(

                <a

                  key={item.name}

                  href={item.href}

                  className="
                    hover:text-white
                    transition-colors
                  "

                >

                  {item.name}

                </a>

              )
            )
          }


        </div>








        {/* DESKTOP BUTTON */}


        <a

          href="#shop"

          className="
            hidden
            sm:block
          "

        >

          <motion.button

            whileHover={{
              scale:1.05
            }}

            whileTap={{
              scale:0.95
            }}

            className="
              px-5
              md:px-6

              py-2

              md:py-2.5

              rounded-full

              text-sm

              font-bold

              text-white

              bg-gradient-to-r

              from-orange-400

              to-pink-500

              shadow-lg

              cursor-pointer
            "

          >

            Order Now

          </motion.button>


        </a>






        {/* MOBILE MENU BUTTON */}


        <button

          onClick={()=>
            setMobileOpen(!mobileOpen)
          }

          className="
            md:hidden

            w-10
            h-10

            rounded-full

            border

            border-white/20

            flex

            items-center

            justify-center

            text-white
          "

        >

          {
            mobileOpen
            ?
            <X size={22}/>
            :
            <Menu size={22}/>
          }


        </button>



      </div>








      {/* MOBILE MENU */}


      <AnimatePresence>


      {
        mobileOpen && (

          <motion.div

            initial={{
              opacity:0,
              height:0
            }}

            animate={{
              opacity:1,
              height:"auto"
            }}

            exit={{
              opacity:0,
              height:0
            }}

            className="
              md:hidden

              bg-black/80

              backdrop-blur-xl

              border-t

              border-white/10

              mt-3
            "

          >


            <div

              className="
                flex
                flex-col

                gap-6

                px-6

                py-6
              "

            >


              {
                links.map(
                  (item)=>(

                    <a

                      key={item.name}

                      href={item.href}

                      onClick={()=>
                        setMobileOpen(false)
                      }

                      className="
                        text-white/80

                        hover:text-white

                        text-lg
                      "

                    >

                      {item.name}

                    </a>

                  )
                )
              }



              <a href="#shop">

                <button

                  className="
                    w-full

                    py-3

                    rounded-full

                    font-bold

                    text-white

                    bg-gradient-to-r

                    from-orange-400

                    to-pink-500
                  "

                >

                  Order Now

                </button>


              </a>



            </div>


          </motion.div>

        )
      }


      </AnimatePresence>



    </motion.nav>

  );
}

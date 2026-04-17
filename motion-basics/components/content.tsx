"use client"
import { motion } from "motion/react"

export const Content = () => {
  return (
    <div 
        style={{
            backgroundImage: `radial-gradient(circle at 0.5px 0.5px, rgba(6,182,212,0.2) 1px, transparent 0)`,
            backgroundSize: "8px 8px",
            backgroundRepeat: "repeat"
        }}
        className='perspective-distant transform-3d h-screen w-full bg-neutral-900 flex items-center justify-center'>
        <motion.button
            whileHover={{
                rotateX: 20,
                rotateY: 20,
                boxShadow: "0px 20px 50px rgba(211, 84, 0, 0.7)",
                y: -10
            }}
            style={{
                translateZ: 100
            }}
            transition={{
                duration: 0.3
            }}
            // whileTap={{
            //     scale: 2,
            //     backgroundColor: "red",
            //     color: "white",
            //     content: "fdfdfd"
            // }}
            // onMouseOver={(e) => e.currentTarget.textContent = "Subscribing..."}
            // onMouseOut={(e) => e.currentTarget.textContent = "Subscribe"}
            // onClick={(e) => e.currentTarget.textContent = "Subscribed"}
            className="relative group hover:text-white transition-colors duration-500 text-neutral-500 px-12 py-4 rounded-lg bg-black shadow-[0px_1px_4px_0px_rgba(255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset]">Subscribe
        <span className="absolute inset-x-0 bottom-px bg-linear-to-r from-transparent via-orange-500 to-transparent h-px w-3/4 mx-auto"></span>
        <span className="absolute opacity-0 group-hover:opacity-100 transition-all duration-500 inset-x-0 bottom-px bg-linear-to-r from-transparent via-orange-500 to-transparent h-2 blur-md w-3/4 mx-auto"></span>
        <span className="h-full bg-red-600 text-white w-1/4 absolute top-0 left-0 opacity-0 group-hover:opacity-20 group-active:w-full group-active:opacity-40 transition-all duration-500 rounded-lg"></span>
        </motion.button>
    </div>
  )
}


// Motion Basics
    // initial={{
        //     rotate: 0
        // }}
        // animate={{
        //     rotate: [0, 10, 0] As many as key frames
        // }}
        // transition={{
        //     duration: 1,
        //     ease: "easeInOut"
        // }}
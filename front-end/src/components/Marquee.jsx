import { motion } from 'framer-motion'
import React from 'react'

export const Marquee = () => {
  motion
  return (
    <div data-scroll data-scroll-section data-scroll-speed=".2" className='w-full py-14 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]'>
      <div className='text border-t-2 border-b-2 border-zinc-300 flex gap-10 whitespace-nowrap overflow-hidden'>
         <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{repeat:Infinity ,ease:"linear", duration:20}} className='text-[16vw] leading-none font-family-["FoundersGroteskXCond-Lt"] uppercase py-0.2 mb-[1vw] font-bold pr-12.42'>Welcome to My Animation</motion.h1>
         <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{repeat:Infinity ,ease:"linear", duration:20}} className='text-[16vw] leading-none font-family-["FoundersGroteskXCond-Lt"] uppercase py-0.2 mb-[1vw] font-bold pr-12.42'>Welcome to My Animation</motion.h1>
      </div>
    </div>
  )
}

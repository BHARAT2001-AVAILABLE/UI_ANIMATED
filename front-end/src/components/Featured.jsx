import { motion, useAnimation } from 'framer-motion'
import React,{useState} from 'react'


export const Featured = () => {
  const cards = [useAnimation(),useAnimation()];

const handleHover=(index)=>{
  cards[index].start({y:"0"});
};

const handleHoverEnd=(index)=>{
  cards[index].start({y:"100%"});
};
 
  return (
    <div className='w-full py-20'>
        <div className='w-full px-20 pt-5 border-b-[1px] border-zinc-700 pb-5'>
             <h1 className='text-7xl font-["Neue_Montreal"] tracking-tight'>Featured projects</h1>
        </div>
        <div className='px-20'>
            <div className='cards w-full flex gap-10 mt-10'>
                <motion.div onHoverStart={()=>handleHover(0)} onHoverEnd={()=>handleHoverEnd(0)} className='cardcontainer relative w-1/2 h-[75vh]'>
                  <h1 className='absolute flex text-[#d28630] font-semibold overflow-hidden right-0 translate-x-1/2 top-1/2 -translate-y-1/2 green z-[9] text-7xl -pb-20 -mb-10 leading-none'>
                  {"VERCEL".split("").map((item,index)=>(
                  <motion.span initial={{y:"100%"}} animate={cards[0]} transition={{ease: [0.83, 0, 0.17, 1], delay:index*.05}} className='inline-block'>{item}</motion.span>

                  ))}</h1>
                   <div className='card w-full h-full rounded-xl bg-green-600 overflow-hidden'>
                      <img className='w-full h-full bg-fit' src="src\assets\vercel.png" alt="bvxvb"/>
                   </div>
                </motion.div>
                <motion.div onHoverStart={()=>handleHover(1)} onHoverEnd={()=>handleHoverEnd(1)} className='cardcontainer relative w-1/2 h-[75vh]'>
                <h1 className='absolute flex overflow-hidden text-[#8b24a4] font-semibold right-full translate-x-1/2 top-1/2 -translate-y-1/2 green z-[9] text-7xl -pb-20 -mb-10 leading-none'>{"NETLIFY".split('').map((item,index)=>(<motion.span initial={{y:"100%"}} animate={cards[1]} transition={{ease: [0.83, 0, 0.17, 1], delay:index*.05}} className='inline-block'>{item}</motion.span>))}</h1>
                   <div className='card w-full h-full rounded-xl bg-green-600 overflow-hidden'>
                   <img className='w-full h-full bg-fit' src="src\assets\hero.png" alt="bvxvb"/>
                   </div>
                </motion.div>
            </div>
      </div>  
    </div>
  )
}

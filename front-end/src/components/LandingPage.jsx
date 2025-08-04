import { motion } from 'framer-motion';
import React from 'react'
import { FaArrowUpLong } from "react-icons/fa6";
export const LandingPage = () => {
  motion
  return (
    <div data-scroll data-scroll-section="-.3" className='w-full h-screen bg-zinc-900 pt-1'>
  
      <div className='textstructure mt-52 px-20'>  
       {["We bring","presentations", "to life with" ,"stunning","animations!"].map((item,index)=>{
          return <div className='masker'>
          <div className='w-fit flex items-end overflow-hidden'>
            {index ===(2) && (<motion.div initial={{width:0}} animate={{width:"6vw"}} transition={{ease:[0.76, 0, 0.24, 1], duration:1}} className='mr-[1vw] ml-[0.1vw] w-[6vw] h-[3.5vw] relative top-[0.1vw] rounded-md bg-[#DADCAB]'></motion.div>)}
            {index ===(3) && (<motion.div initial={{width:0}} animate={{width:"16vw"}} transition={{ease:[0.76, 0, 0.24, 1], duration:1}} className='mr-[1vw] ml-[0.1vw] w-[16vw] h-[3.5vw] relative top-[0.1vw] rounded-md bg-[#F57227]'></motion.div>)}
            {index ===(4) && (<motion.div initial={{width:0}} animate={{width:"9vw"}} transition={{ease:[0.76, 0, 0.24, 1], duration:1}} className='mr-[1vw] ml-[0.1vw] w-[9vw] h-[3.5vw] relative top-[0.1vw] rounded-md bg-[#9651F1]'></motion.div>)}
          <h1 className='flex items-center uppercase text-[4.7vw] leading-[4.2vw]  font-family-["FoundersGroteskCond-Lt"] font-bold'>{item}
          </h1>
          </div>
          </div>
       })}
        </div> 
        

    <div className='border-t-[1px] border-zinc-700 mt-20 flex justify-between py-5 px-20'>
      {["Empowering both public and private enterprises to thrive.",
      "Navigating the journey from bold pitches to groundbreaking IPOs",
    ].map((item,index)=>(
       <p className='text-md font-light tracking-tight leading-none'>{item}</p>
      ))}
      <div className='start flex items-center gap-5 '>
        <div className='px-5 py-2 border-[1px] border-zinc-500 hover:bg-[#525651] rounded-full text-md uppercase'>Start the project</div>
        <div className='w-10 h-10 flex items-center justify-center border-[1px] border-zinc-400 rounded-full hover:bg-[#525651]'>
          <span className='rotate-[45deg]'>
          <FaArrowUpLong/>
          </span>
          </div>
         </div>
       </div> 

    </div>
  )
}

import React from 'react'

export const About = () => {
  return (
    <div className='w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl  text-black'>
        <h1 className="font-['Neue_Montreal'] text-[3.5vw] leading-[4vw] taracking-tight">
        Ochi is a strategic presentation agency that helps visionary businesses secure funding, drive sales, simplify complex ideas, and attract top talent.
        </h1>
        <div className='w-full flex gap-5 border-t-[1px] pt-8 mt-20 border-[#a1b565]'>
          <div className='w-1/2'>
            <h1 className='text-5xl'>Our Approach :</h1>
            <button className='flex uppercase gap-7 items-center px-6 py-4 border-[1px] border-zinc-900 bg-zinc-900 rounded-full mt-8 hover:bg-[#cbf543] text-white'>Read More
                <div className='w-3 h-3 bg-zinc-100 rounded-full'></div>
            </button>
          </div>
          <div className='w-1/2 h-[60vh] rounded-2xl bg-[#a1b565]'>
          </div>
        </div>
    </div>
  )
}

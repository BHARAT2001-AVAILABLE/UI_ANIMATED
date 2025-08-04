import React from 'react'

export const Cards= () => {
  return (
    <div className='w-full h-screen bg-zinc-100 flex items-center px-32 gap-5'>
        <div className='cardcontainer h-[50vh] w-1/2'>
           <div className='card relative w-full rounded-xl h-full bg-[#6F6FC4] flex items-center justify-center'>
             <img className='w-40 rounded-xl' src='src\assets\th (3).jpeg' alt=''/>
             <button className='absolute px-5 py-0.5 rounded-full border-2 left-10 bottom-10'>&copy; 2015-2025</button>
           </div>
        </div>
        <div className='cardcontainer flex gap-5 h-[50vh] w-1/2'>
        <div className='card relative rounded-xl w-1/2 h-full bg-[#454789] flex items-center justify-center'>
                <img className='w-24 rounded-xl' src='src\assets\th (1).jpeg' alt=''/>
                <button className='absolute px-5 py-0.5 rounded-full border-2 left-10 bottom-10'>&copy; 2015-2025</button>
        </div>
        <div className='card relative rounded-xl w-1/2 h-full bg-[#2c2d6b] flex items-center justify-center'>
                <img className='w-24 rounded-xl' src='src\assets\th (2).jpeg' alt=''/>
                <button className='absolute px-5 py-0.5 rounded-full border-2 left-10 bottom-10'>&copy; 2015-2025</button>
        </div>
        </div> 
    </div>
  )
}

import React from 'react'
import { useNavigate } from 'react-router-dom'
import baner_back2 from '../assets/baner_back2.jpeg'
import baner_back3 from '../assets/baner_back3.png'

function BottomBaner() {
  const navigate = useNavigate();

  return (
    <div className='relative mt-24'>
        <img src={baner_back3} alt="baner" className='w-full h-[60rem] object-cover hidden md:block' />
        <img src={baner_back2} alt="baner" className='w-full h-96 object-cover md:hidden' />

        <div className='absolute inset-0 flex flex-col items-center md:items-end md:justify-center pt-16 md:pt-0 md:pr-24'>
            <div className='text-center md:text-right max-w-md md:max-w-lg px-6 md:px-0'>
              <h1 className='text-3xl md:text-5xl font-bold text-white mb-4 leading-tight'>
                Fresh Groceries Delivered to Your Door
              </h1>
              <p className='text-lg md:text-xl text-white/90 mb-8 leading-relaxed'>
                Get fresh, quality groceries delivered right to your doorstep. Shop with convenience and confidence.
              </p>
              <button 
                onClick={() => navigate('/products')}
                className='bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg cursor-pointer'
              >
                Shop Now
              </button>
            </div>
        </div>
    </div>
  )
}

export default BottomBaner
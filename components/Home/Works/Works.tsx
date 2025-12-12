import Image from 'next/image'
import React from 'react'

const Works = () => {
  return (
    <div className='pt-16 pb-16'>
      <h1 className='text-center text-2xl md:text-4xl 
      xl:text-5xl font-bold text-white'>
        A bit look of my recent <br /> <span className='text-emerald-300'>projects</span>
      </h1>

      <div className="w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
        <div 
        data-aos="fade-up" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="0">
          <video src='/images/v1.mp4' 
          autoPlay muted loop width={800} 
          height={650} className='rounded-lg'/>
          <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>Green Motive Frontend</h1>
          <h1 className='pt-2 font-medium text-white/80'>HTML, CSS & Js</h1>
        </div>
        
        <div
        data-aos="fade-up" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="100">
          <video src='/images/v2.mp4' 
          autoPlay muted loop width={800} 
          height={650} className='rounded-lg'/>
          <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>Responsive Portfolio Website</h1>
          <h1 className='pt-2 font-medium text-white/80'>HTML, CSS, Js & Framer Motion</h1>
        </div>

        <div
        data-aos="fade-up" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="200">
          <video src='/images/v3.mp4' 
          autoPlay muted loop width={800} 
          height={650} className='rounded-lg'/>
          <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>SnacXpress -- food delivery website</h1>
          <h1 className='pt-2 font-medium text-white/80'>ReactJs, NodeJs, MongoDB & Framer Motion</h1>
        </div>

        <div
        data-aos="fade-up" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="300">
          <video src='/images/v4.mp4' 
          autoPlay muted loop width={800} 
          height={650} className='rounded-lg'/>
          <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>Accommodation Portal</h1>
          <h1 className='pt-2 font-medium text-white/80'>ReactJs, NodeJs</h1>
        </div>

        <div
        data-aos="fade-up" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="400">
          <video src='/images/v5.mp4' 
          autoPlay muted loop width={800} 
          height={650} className='rounded-lg'/>
          <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>JayTrify Frontend -- music app</h1>
          <h1 className='pt-2 font-medium text-white/80'>HTML, CSS & Js</h1>
        </div>

        <div
        data-aos="fade-up" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="500">
          <video src='/images/v6.mp4' 
          autoPlay muted loop width={800} 
          height={650} className='rounded-lg'/>
          <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>UrbanGreen Tech Frontend</h1>
          <h1 className='pt-2 font-medium text-white/80'>HTML, CSS & Js</h1>
        </div>

      </div>
    </div>
  )
}
// 1:36:23

export default Works
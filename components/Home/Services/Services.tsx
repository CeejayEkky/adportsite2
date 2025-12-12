import React from 'react'

import { FaCode, FaMobileAlt, FaRobot } from 'react-icons/fa'
import { FaChartColumn } from 'react-icons/fa6'

const Services = () => {
  return (
    <div className='pt-16 pb-16'>
        <h1 className='text-center text-2xl
        md:text-4xl xl:text-5xl font-bold text-white'>Let's collaborate <br /> to thrive futuristic results</h1>

        <div className="w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 mt-20
        items-center">
            <div data-aos="fade-right" data-aos-anchor-placement="top-center">
                <FaCode className='w-18 h-18 text-green-500'/>
                <h1 className='mt-6 text-xl md:text-2xl font-bold text-gray-200'>Full-Stack Developer</h1>
                <p className='mt-6 text-gray-300'>Developing websites that are inituitive, efficient and enjoyable to use.</p>
            </div>
            <div data-aos="fade-right" data-aos-anchor-placement="top-center" data-aos-delay="100">
                <FaMobileAlt className='w-18 h-18  text-green-500'/>
                <h1 className='mt-6 text-xl md:text-2xl font-bold text-gray-200'>Frontend Developer</h1>
                <p className='mt-6 text-gray-300'>Designing websites that are inituitive, efficient and user-friendly</p>
            </div>
            <div data-aos="fade-right" data-aos-anchor-placement="top-center" data-aos-delay="200">
                <FaRobot className='w-18 h-18  text-green-500'/>
                <h1 className='mt-6 text-xl md:text-2xl font-bold text-gray-200'>Web & App Developer</h1>
                <p className='mt-6 text-gray-300'>Building up apps that are inituitive, efficient and enjoyable to use.</p>
            </div>
            <div data-aos="fade-right" data-aos-anchor-placement="top-center" data-aos-delay="300">
                <FaChartColumn className='w-18 h-18  text-green-500'/>
                <h1 className='mt-6 text-xl md:text-2xl font-bold text-gray-200'>Data Analyst</h1>
                <p className='mt-6 text-gray-300'>Analyzing statistics and data which will bring about efficient results.</p>
            </div>
        </div>
    </div>
  )
}


export default Services
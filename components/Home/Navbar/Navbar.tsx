'use client'

import { NavLinks } from '@/constant/constant'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { BiDownload } from 'react-icons/bi'
import { FaRobot } from 'react-icons/fa'
import { HiBars3, HiBars3BottomRight } from 'react-icons/hi2'

type Props = {
  openNav: () => void;
}

const Navbar = ({openNav}:Props) => {

  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler=()=>{
      if(window.scrollY >=90) setNavBg(true);
      if(window.scrollY < 40) setNavBg(false);
    };

    window.addEventListener("scroll", handler);

    return () => window.removeEventListener("scroll", handler);

  }, [])

  return (
    <div className={`transition-all ${navBg ? "bg-[#05220cfb] shadow-md" : "fixed"} duration-200 h-[12vh] index3 fixed w-full`}>
      <div className='flex items-center h-full justify-between w-[90%] mx-auto'>
        
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-col">
            <FaRobot className="w-7 h-8 text-black"/>
          </div>
          <h1 className='text-xl hidden sm:block md:text-2xl text-white font-bold'>
            Ceejay .
          </h1>
        </div>

        <div className="hidden lg:flex items-center space-x-10">
          {NavLinks.map((link) => {
            return <Link key={link.id} href={link.url} 
            className='text-base hover:text-emerald-300 text-white
            font-medium transition-all duration-700'>
              <p>{link.label}</p>
            </Link>
          })}
        </div>

        <div className="flex items-center space-x-4">
          <button className='px-8 py-3.5 text-sm cursor-pointer rounded-lg bg-emerald-800
          hover:bg-emerald-900 transition-all duration-300 text-white flex items-center space-x-2'>
            <BiDownload className='w-5 h-5'/> 
            <span>Download CV</span>
          </button>

          <HiBars3 onClick={openNav} className='w-8 h-8 cursor-pointer text-white lg:hidden'/>
        </div>

      </div>
    </div>
  )
}

export default Navbar
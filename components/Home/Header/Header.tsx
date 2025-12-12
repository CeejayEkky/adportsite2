'use client'

import React from "react"
import { BsArrowRight } from "react-icons/bs";
import  Typewriter from "typewriter-effect";
import ParticHead from "./PBg";
import Image from "next/image";

const Header = () => {
  return (
    <div className="relative h-screen w-[90%] 
    mx-auto flex items-center justify-center text-white overflow-hidden flex-col">

      <ParticHead/>

      <div className="relative z-10 flex flex-col items-center">
        <Image
          src="/images/jay.PNG"
          alt="myImage"
          width={150}
          height={150}
          className="rounded-full bg-red-500 border-8 border-[#0e480caa]"
          data-aos="fade-up"
        />
      </div>

      <h1 data-aos="fade-up" data-aos-delay="200" className="text-xl sm:text-xl md:text-xl lg:text-xl  
      mt-6 text-center font-bold tracking-wide">
        I specialize in 
        building responsive, user-friendly <br /> websites — <span className="text-emerald-200">
        from portfolio sites,
        MERN stack sites, <br /> Python libraries to gaming and 3D
        experiences</span>.
      </h1>

      <h2 data-aos="fade-up" data-aos-delay="400"  className="mt-5 mx-auto lg:text-[26px] px-2 text-center sm:text-[18px] font-medium flex items-center">
        I&apos;m Divinedestiny Ekwom, an Enthusiatic -<br/> <span className="text-emerald-200 font-bold">
            <Typewriter options= {{
                strings:[
                    ' Frontend Developer',
                    ' FullStack Developer',
                    ' Game Developer',
                    ' Data Analyst',
                    ' AI Agent Developer',
                    ' Mobile App Developer',
                ],
                autoStart: true,
                loop: true,
                delay: 75,
                deleteSpeed: 50,
                wrapperClassName: 'pl-2 ',
            }}/>
        </span> 
      </h2>

      <button data-aos="fade-up" data-aos-delay="600" className="mt-6 px-10 py-4 bg-green-800 hover:bg-green-900 
      transition-all duration-300 cursor-pointer rounded-full text-lg font-medium index2">
        <span>Check Out My Works</span>
        <BsArrowRight className="w-5 h-5 ml-2 inline-block"/>
      </button>
    </div>
  );
};

export default Header;

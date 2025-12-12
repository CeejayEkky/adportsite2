import React from 'react'
import ResumeCard from './ResumeCard'
import { FaCodepen, FaGolfBall, FaReact } from 'react-icons/fa'
import { BsDatabase, BsHddFill, BsRobot } from 'react-icons/bs'

const Resume = () => {
  return (
    <div className='pt-20 pb-16'>
        <div className="w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 xl:grid-cols-2 gap-10">
            <div>
                <h1 className='text-3xl sm:text-4xl 
                sm:text-4xl font-bold text-white'>
                    My Work <span className='text-emerald-200'>Experience</span>
                </h1>
                <div className="mt-10" data-aos="zoom-in" data-aos-anchor-placement="top-center">
                    <ResumeCard Icon={FaCodepen} date='' role="Full-Stack Developer"/>
                    <ResumeCard Icon={FaReact} date='' role="Frontend Developer"/>
                    <ResumeCard Icon={FaGolfBall} date='' role="Game Developer"/>
                </div>
            </div>

            <div>
                <h1 className='text-3xl sm:text-4xl 
                sm:text-4xl font-bold text-white'>
                    My <span className='text-emerald-200'>Education</span>
                </h1>
                <div className="mt-10" data-aos="zoom-out" data-aos-anchor-placement="top-center"
                data-aos-delay="300">
                    <ResumeCard Icon={BsRobot} date='2028 - 2029' role="SDLC Participation Certificate"/>
                    <ResumeCard Icon={BsHddFill} date='2023 - 2027' role="Bachelor in Computer Science"/>
                    <ResumeCard Icon={BsDatabase} date='2019 - 2021' role="Data Analysis Certificate"/>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Resume
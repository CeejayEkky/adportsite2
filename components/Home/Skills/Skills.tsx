'use client'

import React from 'react'
import { SiBootstrap, SiJavascript, SiMongodb, SiNodedotjs, SiPycharm, SiPypy, SiPython, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si'

import Tilt from 'react-parallax-tilt'

const skills = [
    {
        name: "JavaScript",
        icon: <SiJavascript/>,
        percentage: 87,
    },
    {
        name: "ReactJs",
        icon: <SiReact/>,
        percentage: 94,
    },
    {
        name: "NextJs",
        icon: <SiJavascript/>,
        percentage: 92,
    },
    {
        name: "MongoDB",
        icon: <SiMongodb/>,
        percentage: 80,
    },
    {
        name: "Tailwind CSS",
        icon: <SiTailwindcss/>,
        percentage: 87,
    },
    {
        name: "Bootstrap",
        icon: <SiBootstrap/>,
        percentage: 77,
    },
    {
        name: "NodeJs",
        icon: <SiNodedotjs/>,
        percentage: 81,
    },
    {
        name: "TypeScript",
        icon: <SiTypescript/>,
        percentage: 85,
    },
    {
        name: "Python",
        icon: <SiPython/>,
        percentage: 82,
    },
]

const Skills = () => {
  return (
    <div className='pt-16 pb-16'>
      <h1 className='text-center text-2xl md:text-4xl 
      xl:text-5xl font-bold text-white'>
        My Exquisite <span className='text-emerald-300'>Skills</span>
      </h1>
      <div className="flex flex-wrap justify-center gap-6 mt-16 lg:mr-16 lg:ml-16">
        {skills.map((skill, i)=> {
            return  (
                <Tilt 
                key={skill.name} scale={1.15} 
                transitionSpeed={400}
                >
                    <div 
                    data-aos="flip-right" 
                    data-aos-anchor-placement="top-center"
                    data-aos-delay={i * 100}
                    className="bg-[#13411e45] text-center
                    w-40 h-48 rounded-3xl flex
                    flex-col items-center justify-center 
                    shadow-lg transition hover:scale-105">
                        <div className='text-5xl mb-4 text-gray-300'>{skill.icon}</div>
                        <p className='text-2xl text-white font-semibold'>{skill.percentage}%</p>
                        <p className='text-amber-400 mt-1'>{skill.name}</p>
                    </div>
                </Tilt>
            )
        })}
      </div>
    </div>
  )
}

export default Skills
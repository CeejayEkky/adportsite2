'use client'

import React, { useEffect } from 'react'
import Header from './Header/Header'
import Services from './Services/Services'
import Resume from './Resume/Resume'
import Works from './Works/Works'
import Skills from './Skills/Skills'
import Users from './Users/Users'
import Blog from './Blog/Blog'
import Contact from './Contact/Contact'
import AOS from "aos";
import 'aos/dist/aos.css'; 

const Home = () => {

  useEffect(() => {
    const initAOS = async ()=> {
      await import("aos");
      AOS.init({
        duration:1000,
        easing: 'ease',
        once: true,
        anchorPlacement: "top-bottom",
      });
    };

    initAOS();
  }, [])
  return (
    <div className='overflow-hidden'>
      <Header key='home'/>
      <Services key='serve'/>
      <Resume key='resume'/>
      <Works key='works'/>
      <Skills key='skills'/>
      <Users key='testimonials'/>
      <Blog key='blog'/>
      <Contact key='contact'/>
    </div>
  )
}
// 2:36:12
export default Home


// Choose any business process 
// from the finance or education 
// domain and draw a DFD (Data Flow Diagram). 
// Write a short discussion on the diagram
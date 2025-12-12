'use client'

import React, { useState } from 'react'
import Navbar from './Navbar'
import MobileNav from './MobileNav'

const RespNav = () => {

  const [showNav, setShowNav] = useState(false);

  const openNavHandler = () => setShowNav(true);
  const closeNavHandler = () => setShowNav(false);

  return (
    <div>
        <Navbar openNav={openNavHandler}/>
        <MobileNav showNav={showNav} closeNav={closeNavHandler}/>
    </div>
  )
}

// 22:48
export default RespNav
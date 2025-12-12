import { NavLinks } from '@/constant/constant'
import Link from 'next/link'
import React from 'react'
import { CgClose } from 'react-icons/cg';

type Props = {
  showNav: boolean;
  closeNav: () => void;
}

const MobileNav = ({closeNav, showNav}:Props) => {

  const navOpen = showNav ? "translate-x-0" : "translate-x-[100%]"

  return (
    <div>
      <div className={`fixed inset-0 ${navOpen} transform transition-all right-0 duration-500 index3
    bg-black opacity-70 w-full h-screen`}></div>
      <div className={`text-white fixed ${navOpen} justify-center flex flex-col h-full transform transition-all
      duration-500 index4 delay-300 w-[80%] sm:w-[60%] bg-green-800 space-y-6 index2 right-0`}>
        {NavLinks.map((link)=> {
          return (
          <Link href={link.url} key={link.id}>
            <p className="text-white w-fit 
            text-xl ml-22 border-b-[1.5px] pb-1
             border-white sm:text-[30px]">
              {link.label}
            </p>
          </Link>
          );
        })}
        <CgClose onClick={closeNav} className='absolute top-[1.6rem] right-[2.2rem] sm:w-8 w-6 h-6 cursor-pointer'/>
      </div>
    </div>
  );
}

export default MobileNav
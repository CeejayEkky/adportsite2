'use client'

import React, { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa';

const GetUp = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisible = () => {
            if(window.scrollY > 300) setIsVisible(true);
            else setIsVisible(false);
        };

        window.addEventListener("scroll", toggleVisible);
        return () => window.removeEventListener("scroll", toggleVisible);
    }, []);

    const getUp = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <div className='fixed bottom-4 animate-pulse right-4'>
            {isVisible && (
                <button className='bg-emerald-950/60 cursor-pointer text-white roudned-full w-12 h-12
                flex items-center justify-center focus:outline-none'
                onClick={getUp}>
                    <FaArrowUp />
                </button>
            )}
        </div>
    );
};

export default GetUp
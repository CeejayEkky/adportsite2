"use client";

import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import UCard from "./UCard";

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
  },
};

const Users = () => {
  return (
    <div className="pt-16 pb-16">
      <h1
        className="text-center text-2xl md:text-4xl 
      xl:text-5xl font-bold text-white"
      >
        Great appreciations{" "}
        <span className="text-emerald-300">from my clients.</span>
      </h1>
      <div className="mt-16 w-[70%] mx-auto">
        <Carousel
          showDots={false}
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={4000}
        >
          <UCard
            image="/images/q2.png"
            name="Oluwaseyi Adekunle"
            role="CyberSecurity Analyst, Georgia"
          />
          <UCard
            image="/images/q3.png"
            name="Greg James"
            role="Frontend Developer"
          />
          <UCard
            image="/images/q4.jpeg"
            name="Innocent Chioma"
            role="Graphics Designer, JASAT Tech"
          />
          <UCard
            image="/images/q5.png"
            name="John Paul"
            role="UI/UX Designer"
          />
          <UCard
            image="/images/q1.png"
            name="Afolayan Marvelous"
            role="Web Developer"
          />
        </Carousel>
        ;
      </div>
    </div>
  );
};

// 1:52:33

export default Users;

import React from "react";
import { BiEnvelope, BiMapPin, BiPhone } from "react-icons/bi";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="pt-16 pb-16">
      <div
        className="w-[90%] md:w-[80%] lg:w-[70%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10
      items-center"
      >
        <div
        data-aos="zoom-out" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="0"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-200">
            Want some help?
          </h1>
          <p className="text-gray-400 mt-6 text-base sm:text-lg">
            Schedule a text or call with me, let's help each other and discuss
            how your goals can be achieved.
          </p>
          <div className="mt-7">
            <div className="flex items-center space-x-3 mb-4">
              <BiEnvelope className="w-9 h-9 text-emerald-300" />
              <p className="text-xl font-bold text-gray-400">
                ekwomdivinedestiny300@gmail.com
              </p>
            </div>
            <div className="flex items-center space-x-3 mb-4">
              <BiPhone className="w-9 h-9 text-emerald-300" />
              <p className="text-xl font-bold text-gray-400">
                +234 907 461 4559
              </p>
            </div>
            <div className="flex items-center space-x-3 mb-4">
              <BiMapPin className="w-9 h-9 text-emerald-300" />
              <p className="text-xl font-bold text-gray-400">Lagos, Nigeria</p>
            </div>
          </div>
          <div className="flex items-center mt-8 space-x-3">
            <div
              className="w-14 h-14 bg-emerald-950/60 rounded-full flex items-center
                cursor-pointer justify-center flex-col hover:bg-emerald-800 transition-all duration-300"
            >
              <FaFacebookF className="text-white w-6 h-6" />
            </div>
            <div
              className="w-14 h-14 bg-emerald-950/60 rounded-full flex items-center
                cursor-pointer justify-center flex-col hover:bg-blue-900 transition-all duration-300"
            >
              <FaLinkedinIn className="text-white w-6 h-6" />
            </div>
            <div
              className="w-14 h-14 bg-emerald-950/60 rounded-full flex items-center
                cursor-pointer justify-center flex-col hover:bg-gray-700 transition-all duration-300"
            >
              <FaGithub className="text-white w-6 h-6" />
            </div>
            <div
              className="w-14 h-14 bg-emerald-950/60 rounded-full flex items-center
                cursor-pointer justify-center flex-col hover:bg-pink-800 transition-all duration-300"
            >
              <FaInstagram className="text-white w-6 h-6" />
            </div>
          </div>
        </div>
        <div 
        data-aos="zoom-in" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="100"
        className="md:p-10 p-5 bg-[#13321c] rounded-lg">
          <input
            type="text"
            placeholder="Full Name"
            className="px-4 py-3.5 mt-6 bg-[#3a5936] text-white outline-none roudned-md
            w-full placeholder:text-white/70"
          />
          <input
            type="email"
            placeholder="Email"
            className="px-4 py-3.5 mt-6 bg-[#3a5936] text-white outline-none roudned-md
            w-full placeholder:text-white/70"
          />
          <input
            type="number"
            placeholder="Mobile Number"
            className="px-4 py-3.5 mt-6 bg-[#3a5936] text-white outline-none roudned-md
            w-full placeholder:text-white/70"
          />
          <textarea
            placeholder="Your message"
            className="px-4 py-3.5 mt-6 bg-[#3a5936] text-white outline-none roudned-md
            w-full placeholder:text-white/70 resize-none heightz"
          ></textarea>
          <button className="mt-8 px-12 py-4 bg-emerald-950 hover:bg-emerald-900 transition-all
          duration-300 cursor-pointer text-lg font-bold text-white rounded-full">Deliver Message</button>
        </div>
      </div>
    </div>
  );
};

export default Contact;

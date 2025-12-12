import React from 'react'
import BlogCard from './BlogCard'

const Blog = () => {
  return (
    <div className="pt-16 pb-16">
      <h1
        className="text-center text-2xl md:text-4xl 
      xl:text-5xl font-bold text-white"
      >
        My Latest{" "}
        <span className="text-emerald-300">Blogs</span>
      </h1>

      <div className="w-[70%] mx-auto grid grid-cols-1 xl:grid-cols-3 xl:gap-4 gap-10 items-center mt-16">
        <div
        data-aos="fade-right" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="0">
            <BlogCard image="/images/n1.png" 
            role="Learn how to develop a completely responsive portfolio site with NextJs"/>
        </div>

        <div
        data-aos="fade-right" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="100">
            <BlogCard image="/images/n2.png" 
            role="Learn how to develop a completely responsive fullstack site with MERN"/>
        </div>

        <div
        data-aos="fade-right" 
        data-aos-anchor-placement="top-center"
        data-aos-delay="200">
            <BlogCard image="/images/n3.png" 
            role="Learn how to develop a fully responsive 3D Gaming site with Threejs and others"/>
        </div>

      </div>
    </div>
  )
}

export default Blog
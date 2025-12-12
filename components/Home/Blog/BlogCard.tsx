import Image from "next/image";
import React from "react";

type Props = {
  image: string;
  role: string;
};

const BlogCard = ({ image, role }: Props) => {
  return (
    <div>
      <Image
        src={image}
        alt="web"
        width={500}
        height={500}
        className="object-cover"
      />
      <p className="mt-4 text-gray-500 font-medium text-base sm:text-lg">19 December 2025</p>
      <h1 className="mt-5 text-lg sm:text-xl font-bold 
      text-white hover:underline cursor-pointer 
      hover:text-amber-300 transition-all duration-300">{role}
      </h1>
      <div className="mt-4 flex gap-2 items-center">
        <p className="px-4 py-1.5 bg-blue-950 text-white text-sm sm:text-base font-bold rounded-full">
          NextJs
        </p>
        <p className="px-4 py-1.5 bg-blue-950 text-white text-sm sm:text-base font-bold rounded-full">
          Tailwind
        </p>
        <p className="px-4 py-1.5 bg-blue-950 text-white text-sm sm:text-base font-bold rounded-full">
          React
        </p>
      </div>
    </div>
  );
};

export default BlogCard;

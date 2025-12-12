import Image from "next/image";
import React from "react";

type Props = {
  name: string;
  image: string;
  role: string;
};

const UCard = ({ name, image, role }: Props) => {
  return (
    <div className="m-2">
      <Image
        src={image}
        alt="client"
        width={60}
        height={60}
        className="rounded-full"
      />
      <p className="mt-6 text-base text-gray-200 font-medium">
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe a amet
        consectetur deserunt excepturi tenetur ducimus aperiam dolore fuga
        consequuntur! "
      </p>
      <h1 className="mt-6 text-xl font-black text-amber-200">{name}</h1>
      <p className="mt-1 text-white">{role}</p>
    </div>
  );
};

export default UCard;

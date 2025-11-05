import React from 'react';
import Image from 'next/image';

type Props = {
  image: string;
  num: string;
  title: string;
  description: string;
};

const HowItWorkCard = ({ image, num, title, description }: Props) => {
  return (
    <div className="relative text-center">
      {/* Image */}
      <Image
        src={image}
        alt={title}
        width={250}
        height={250}
        className="object-contain mx-auto"
      />

      {/* Number badge */}
      <div className="absolute top-0 left-0 w-14 h-14 rounded-full bg-pink-600 text-white text-xl font-bold flex items-center justify-center">
        {num}
      </div>

      {/* Title */}
      <h1 className="mt-6 text-lg sm:text-xl font-bold">{title}</h1>

      {/* Description */}
      <p className="mt-3 mx-auto sm:w-[80%] text-gray-700 dark:text-gray-300 font-medium">
        {description}
      </p>

      {/* Link */}
      <p className="mt-4 text-base font-bold text-blue-800 dark:text-blue-400 hover:text-blue-600 transition-all duration-150 cursor-pointer">
        Start Earning &rarr;
      </p>
    </div>
  );
};

export default HowItWorkCard;


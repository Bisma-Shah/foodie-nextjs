import React from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";

type Props = {
  reviewTitle: string;
  userName: string;
  userImage: string;
  role: string;
};

const ReviewCard = ({ reviewTitle, role, userImage, userName }: Props) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-lg mr-4 shadow-md">
      {/* Review Title */}
      <h1 className="font-bold">{reviewTitle}</h1>

      {/* Stars */}
      <div className="mt-2 flex items-center">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} className="text-yellow-300 h-5 w-5" />
        ))}
      </div>

      {/* Review Text */}
      <p className="mt-4 text-base font-medium text-gray-800 dark:text-gray-300">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequatur
        officiis laudantium numquam aliquam eum veniam ad sit. Excepturi, ex
        nisi.
      </p>

      {/* Divider */}
      <div className="block w-full h-[1px] bg-gray-300 dark:bg-gray-700 mt-6 mb-6"></div>

      {/* User Info */}
      <div className="flex items-center space-x-4">
        <Image
          src={userImage}
          alt={userName}
          width={60}
          height={60}
          className="rounded-full"
        />
        <div>
          <h1 className="text-lg font-bold">{userName}</h1>
          <p className="text-sm sm:text-base">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;


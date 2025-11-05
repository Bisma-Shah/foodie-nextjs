'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { HiBars3BottomRight } from 'react-icons/hi2';
import { MdDeliveryDining } from 'react-icons/md';
import ThemeToggler from '@/components/Helper/ThemeToggler';
import { Navlinks } from '@/constant/constant';

type Props = {
  openNav: () => void;
};

const Nav = ({ openNav }: Props) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler = () => setNavBg(window.scrollY >= 90);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={`fixed z-[100] w-full h-[12vh] transition-all duration-300 ${
        navBg ? 'bg-white dark:bg-gray-900 shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full w-[90%] items-center justify-between xl:w-[80%]">
        {/* LOGO */}
        <div className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-950 dark:bg-white">
            <MdDeliveryDining className="h-6 w-6 text-white dark:text-black" />
          </div>
          <h1 className="hidden text-xl font-bold text-black dark:text-white sm:block md:text-2xl">
            Foodie
          </h1>
        </div>

        {/* Navlinks */}
        <div className="hidden items-center space-x-10 lg:flex">
          {Navlinks.map((link) => (
            <Link
              key={link.id}
              href={link.url}
              className="font-bold text-black transition-all duration-200 hover:text-green-700 dark:text-white dark:hover:text-green-400"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Join Now button */}
          <button className="rounded-lg bg-blue-950 px-8 py-2.5 font-bold text-white transition-all duration-300 hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200">
            Join Now
          </button>

          {/* Theme Toggler */}
          <ThemeToggler />

          {/* Mobile Menu Icon */}
          <HiBars3BottomRight
            onClick={openNav}
            className="h-8 w-8 cursor-pointer text-blue-950 dark:text-white lg:hidden"
          />
        </div>
      </div>
    </nav>
  );
};

export default Nav;

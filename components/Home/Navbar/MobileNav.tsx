import React from 'react';
import Link from 'next/link';
import { CgClose } from 'react-icons/cg';
import { Navlinks } from '@/constant/constant';

type Props = {
  showNav: boolean;
  closeNav: () => void;
};

const MobileNav = ({ showNav, closeNav }: Props) => {
  const navOpen = showNav ? 'translate-x-0' : '-translate-x-full';

  return (
    <div>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[1002] h-screen w-full bg-black opacity-70 transform transition-all duration-500 ${
          showNav ? 'block' : 'hidden'
        }`}
        onClick={closeNav}
      ></div>

      {/* Sidebar Nav */}
      <div
        className={`fixed top-0 left-0 z-[1050] flex h-full w-[80%] sm:w-[60%] flex-col justify-center space-y-6 bg-blue-950 text-white transform transition-all duration-500 ${navOpen}`}
      >
        {Navlinks.map((link) => (
          <Link key={link.id} href={link.url} onClick={closeNav}>
            <p className="ml-12 w-fit border-b-[1.5px] border-white pb-1 text-[20px] text-white sm:text-[30px]">
              {link.label}
            </p>
          </Link>
        ))}

        {/* Close icon */}
        <CgClose
          onClick={closeNav}
          className="absolute right-[1.4rem] top-[0.7rem] h-6 w-6 sm:h-8 sm:w-8 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default MobileNav;

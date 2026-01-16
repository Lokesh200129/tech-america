"use client";

import React, { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Image from "next/image";

const links = [
  { name: "Wearables", href: "/wearables" },
  { name: "Fitness", href: "/fitness" },
  { name: "Smart Devices", href: "/smart-devices" },
  { name: "Gadgets", href: "/gadgets" },
];
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const handleCloseMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full sticky.  top-0 z-50 transition-all duration-300 bg-white/50 backdrop-blur-lg border-b border-neutral-300 ${isScrolled ? "shadow-md" : ""
        } text-black`}
    >
      {/* Desktop View */}
      <div className="hidden lg:flex container mx-auto items-center justify-between sm:p-4">
        {/* Logo on the left */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/">
          <Image
            src="/logo.png"
            alt="Logo"
            width={140}
            height={100}
            className="w-fit h-16 "
          />
        </a>

        {/* Categories on the right */}
        <ul className="flex space-x-8 font-semibold text-md tracking-wide">
          {links.map((category, index) => (
            <li key={index}>
              <a
                href={category.href}
                className=" hover:font-bold transition-all duration-300"
              >
                {category.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden flex items-center justify-between px-4 py-2">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/">
          <Image src="/logo.png" alt="Logo" width={140} height={100} />
        </a>
        <div className="text-2xl text-black" onClick={toggleMenu}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <ul className="lg:hidden flex flex-col items-center space-y-4 py-4 font-semibold text-base tracking-wide text-black bg-white shadow-md">
          {links.map((category, index) => (
            <li key={index}>
              <a
                onClick={handleCloseMenu}
                href={category.href}
                className="hover:text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-red-700"
              >
                {category.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Header;

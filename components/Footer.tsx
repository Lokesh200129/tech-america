import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-neutral-400  py-10 border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Logo */}
        <div className="mb-6">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="inline-block">
            <Image
              src="/logo.png"
              alt="Logo"
              width={160}
              height={40}
              className="mx-auto h-auto"
            />
          </a>
        </div>

        {/* Divider */}
        <hr className="border-gray-700 mb-6" />

        {/* Footer as */}
        <div className="flex flex-col items-center text-sm  gap-y-4">
          {/* First row */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
            {[
              { name: "Wearables", href: "/wearables" },
              { name: "Fitness", href: "/fitness" },
              { name: "Smart Devices", href: "/smart-devices" },
              { name: "Gadgets", href: "/gadgets" },
            ].map((category, index) => (
              <div key={index}>
                <a
                  href={category.href}
                  className="hover:text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-red-700"
                >
                  {category.name}
                </a>
              </div>
            ))}
          </div>

          {/* Second row */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/about" className="hover:underline">
              About
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/contact" className="hover:underline">
              Contact
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/terms-and-conditions"
              className=" hover:underline"
            >
              Terms & Conditions
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/privacy-policy"
              className=" hover:underline"
            >
              Privacy Policy
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/dmca" className=" hover:underline">
              DMCA
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/cookie-policy"
              className=" hover:underline"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

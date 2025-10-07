"use client";

import { useEffect, useState } from "react";

interface NavBarProps {
  title: string;
  url: string;
  id: number;
}

export default function NavigationBar() {
  const navBarData: NavBarProps[] = [
    { title: "Home", url: "#home", id: 1 },
    { title: "About", url: "#about", id: 2 },
    { title: "Works", url: "#works", id: 3 },
    { title: "Contact", url: "#contact", id: 4 },
  ];

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
    id="home"
      className="flex items-center justify-between px-6 md:px-12 py-4 bg-[#fff9] backdrop-sepia-[5px]   "
    >
      {/* Left - Name */}
      <h1 className="text-[1.rem] tracking-tighter md:text-2xl font-medium">Ganesh Naik L R</h1>

      {/* Desktop Nav (centered, sticky when scrolling) */}
      <div
        className={`hidden md:block transition-all duration-300 ${
          isSticky
            ? "fixed top-6 left-1/2 transform -translate-x-1/2 bg-white shadow-md rounded-full px-10 py-3 z-40"
            : ""
        }`}
      >
        <div className="flex gap-8 items-center">
          {navBarData.map((item) => (
            <a
              key={item.id}
              href={item.url}
              className="px-3 py-1 text-base hover:bg-gray-100 rounded-full"
            >
              {item.title}
            </a>
          ))}
        </div>
      </div>

      {/* Right - Resume button */}
      <a
        href="/resume"
        className="hidden md:inline-block px-6 py-2 bg-black text-white rounded-full"
      >
        Download Me
      </a>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-full px-4">
        <div className="bg-white/90 backdrop-blur-md shadow-lg rounded-full px-6 py-3 flex items-center justify-around max-w-[90%] mx-auto">
          {navBarData.map((item) => (
            <a
              key={item.id}
              href={item.url}
              className="text-sm font-medium py-2"
            >
              {item.title}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

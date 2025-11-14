
"use client";
import React, { useState, useEffect, useRef } from "react";
import useScrollY from "@/app/utils/hooks/useScrollY";

const Header = () => {
  const scrollY = useScrollY();
  const isTransparent = scrollY === 0;

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const toggleDropdown = (menu: string) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dropdownItems = [
    { label: "Menu 1", items: ["Option A", "Option B", "Option C"] },
    { label: "Menu 2", items: ["Option D", "Option E"] },
    { label: "Menu 3", items: ["Option F", "Option G", "Option H"] },
    { label: "Menu 4", items: ["Option X", "Option Y"] },
  ];

  return (
    <>
      {/* MOBILE SIDEBAR OVERLAY */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMobileOpen(false)}
        ></div>
      )}

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white z-50 transform transition-transform duration-300 shadow-lg ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-6">
          {dropdownItems.map((menu, index) => (
            <div key={index}>
              <button
                className="flex items-center justify-between w-full text-left text-[#214F4A] text-lg font-medium"
                onClick={() => toggleDropdown(menu.label)}
              >
                {menu.label}
                <svg
                  className={`w-5 h-5 transform transition-transform duration-300 ${
                    openDropdown === menu.label ? "rotate-180" : "rotate-0"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openDropdown === menu.label && (
                <div className="mt-2 ml-2 flex flex-col gap-1">
                  {menu.items.map((item, idx) => (
                    <button
                      key={idx}
                      className="text-left px-3 py-2 bg-white text-black hover:bg-gray-100 active:bg-gray-200 rounded"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          
        </div>
      </div>

      {/* DESKTOP HEADER */}
      <header
        className={`w-full fixed top-0 left-0 z-30 transition-all duration-300 ${
          isTransparent ? "bg-transparent" : "bg-white shadow-md"
        }`}
      >
        <div
          ref={dropdownRef}
          className="max-w-7xl mx-auto flex items-center md:justify-between px-6 py-4"
        >
          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="#214F4A"
              className="w-7 h-7"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 6h16.5m-16.5 6h16.5" />
            </svg>
          </button>
          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            {/* <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" /> */}
            <span className="text-xl font-semibold text-[#214F4A]">Logo</span>
          </div>
          <div className="flex gap-4 px-24 md:hidden">
             <button className="px-4 py-1 text-[#214F4A] border border-[#214F4A] rounded-lg text-sm">Login</button>
             <button className="px-6 py-1 bg-[#214F4A] text-white rounded-lg text-sm">Sign Up</button>
          </div>
          {/* Desktop Menus */}
          <div className="hidden md:flex items-center gap-8">
            {dropdownItems.map((menu, index) => (
              <div key={index} className="relative">
                <button
                  onClick={() => toggleDropdown(menu.label)}
                  className="flex items-center gap-2 text-base font-medium text-[#214F4A] hover:text-[#163b37] transition"
                >
                  {menu.label}

                  <svg
                    className={`w-4 h-4 transform transition-transform duration-300 ${
                      openDropdown === menu.label ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown */}
                <div
                  className={`absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-lg overflow-hidden transform origin-top transition-all duration-300 ${
                    openDropdown === menu.label
                      ? "opacity-100 scale-y-100"
                      : "opacity-0 scale-y-0 pointer-events-none"
                  }`}
                >
                  {menu.items.map((item, idx) => (
                    <button
                      key={idx}
                      className="w-full text-left px-4 py-2 text-black bg-white hover:bg-gray-100 active:bg-gray-200 text-sm"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-4 py-2 text-[#214F4A] border border-[#214F4A] rounded-lg hover:bg-[#1b3d3a] hover:text-white transition">
              Login
            </button>
            <button className="px-4 py-2 bg-[#214F4A] text-white rounded-lg hover:bg-[#1b3d3a] transition">
              Sign Up
            </button>
          </div>

          
        </div>
      </header>
    </>
  );
};

export default Header;

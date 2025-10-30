"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowUpDownIcon, MenuIcon, XIcon, ArrowUp, ChevronDown } from "lucide-react";
import { menuItems } from "../data/menuItems";
import Image from "next/image";
import Cookies from "js-cookie";

export default function Sidebar({ active, setActive }) {
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState("User");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // 🧠 Read user cookie
  useEffect(() => {
    const userCookie = Cookies.get("user");
    if (userCookie) {
      try {
        const user = JSON.parse(userCookie);
        if (user.name) setUserName(user.name);
      } catch (err) {
        console.error("Error parsing user cookie:", err);
      }
    }
  }, []);

  // 🧩 Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    Cookies.remove("user");
    window.location.href = "/login";
  };

  return (
    <>
      {/* 🌐 Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between bg-[#1D4645] p-4 shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="text-white font-bold text-lg">Mentoroid</div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white focus:outline-none"
        >
          {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* 🌙 Sidebar Drawer */}
      <div
        className={`fixed md:static top-0 left-0 h-full md:h-screen w-4/5 sm:w-2/5 md:w-1/4 lg:w-1/5 bg-[#1D4645] p-6 rounded-r-[37px] shadow-2xl transform transition-transform duration-300 flex flex-col z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo Section */}
        <div className="flex-shrink-0 w-full h-[60px] bg-[#173837] flex items-center justify-between px-5 rounded-[20px] shadow-md mt-10 md:mt-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-white font-semibold rounded-md">
              M
            </div>
            <div className="flex flex-col leading-tight">
              <div className="text-white font-bold text-lg">Mentoroid</div>
              <p className="text-sm text-white opacity-70">Free Plan</p>
            </div>
          </div>
          <ArrowUpDownIcon className="text-white w-4 h-4 opacity-80 cursor-pointer" />
        </div>

        {/* Menu Section */}
        <div className="mt-8 flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-[#173837] scrollbar-track-transparent hover:scrollbar-thumb-[#205b5a]">
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setActive(item.id);
                setIsOpen(false);
              }}
              className={`flex items-center space-x-4 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                active === item.id
                  ? "bg-[#173837] text-white"
                  : "hover:bg-[#173837] text-gray-300"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </div>

        {/* 👤 Bottom Profile Section with Dropdown */}
        <div
          ref={dropdownRef}
          className="relative mt-6 w-full bg-[#173837] rounded-[20px] shadow-md"
        >
          <div
            className="flex items-center justify-between px-5 py-3 cursor-pointer"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="flex items-center space-x-3">
              <Image
                src="https://i.pinimg.com/1200x/67/51/ee/6751ee91b9d874d4ebf717a7c251667f.jpg"
                alt="Profile"
                width={40}
                height={40}
                className="w-10 h-10 rounded-md object-cover"
              />
              <div className="flex flex-col leading-tight">
                <p className="text-sm text-white opacity-70">Welcome back,</p>
                <div className="text-white font-bold text-lg flex items-center gap-1">
                  {userName}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      showDropdown ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dropdown Menu */}
          {showDropdown && (
            <div className="absolute bottom-[70px] left-0 w-full bg-[#102927] rounded-xl shadow-lg overflow-hidden border border-[#245f5c] animate-fadeIn">
              <button
                className="w-full text-left px-5 py-3 text-gray-100 hover:bg-[#205b5a] transition"
                onClick={() => alert('Profile clicked')}
              >
                👤 Profile
              </button>
              <button
                className="w-full text-left px-5 py-3 text-gray-100 hover:bg-[#205b5a] transition"
                onClick={() => alert('Settings clicked')}
              >
                ⚙️ Settings
              </button>
              <button
                className="w-full text-left px-5 py-3 text-red-400 hover:bg-[#341f1f] transition"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 🌫 Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

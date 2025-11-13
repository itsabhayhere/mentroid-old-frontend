"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import CodingTechnology from "@/app/dashboard/(codingTechnology)/CodingTechnology";

export default function TopBar({ active }) {
  const [userName, setUserName] = useState("Admin");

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

  const handleLogout = () => {
    Cookies.remove("user");
    window.location.href = "/login";
  };

  // 🧠 Nicely formatted label for each section
  const sectionLabels = {
    dashboard: "Dashboard",
    onboarding: "Onboarding",
    brain: "Brain Battle",
    quiz: "Quiz",
    explore: "Explore Subjects",
    podcast: "Podcasts",
    podcastDetail: "Podcast Details",
    subjectChat: "Subject Chat",
    summarize: "Summarizer",
    summarizeView: "Summary View",
    codingtech: "Coding & Technology",
    writingcomm :"Writing Communication"
  };

  const currentSection = sectionLabels[active] || "Dashboard";

  return (
    <div className="w-full bg-white flex items-center justify-between px-10 py-4 shadow-md rounded-[16px]">
      {/* Left section - Current section + Plan */}
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-[#0B3D91]">
          {currentSection}
        </h2>

      
      </div>

      {/* Right section - Greeting + Logout */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <svg
            className="w-5 h-5 text-gray-600"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-gray-800 font-medium">
            Hello <span className="font-semibold text-[#0B3D91]">{userName}</span>
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm font-semibold text-white bg-[#0B3D91] px-5 py-2 rounded-lg hover:bg-[#072b6a] transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

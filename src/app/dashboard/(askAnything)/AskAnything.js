'use client';
import { useState } from "react";
import Card from "../../components/Card";

export default function DashboardScreen() {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setFileName(file.name);
  };

  const cards = [
    {
      id: 1,
      title: "Flashcards",
      image: "https://cdn-icons-png.flaticon.com/512/4904/4904198.png",
      href: "/flashcards",
      color: "from-pink-500 to-pink-700",
    },
    {
      id: 2,
      title: "AI Chatbot",
      image: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png",
      href: "/chatbot",
      color: "from-green-500 to-emerald-700",
    },
    {
      id: 3,
      title: "Practice Tests",
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      href: "/tests",
      color: "from-blue-500 to-indigo-700",
    },
    {
      id: 4,
      title: "Learning Roadmap",
      image: "https://cdn-icons-png.flaticon.com/512/201/201623.png",
      href: "/roadmap",
      color: "from-yellow-500 to-amber-700",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-start sm:justify-center min-h-screen px-4 sm:px-6 md:px-12 py-20 sm:py-24 text-center text-white overflow-y-auto">
      
      {/* Plan Options */}
      <div className="flex flex-col sm:flex-row items-center justify-center w-full sm:w-auto gap-3 sm:gap-6 mt-4 sm:mt-0">
        <button className="w-full sm:w-auto text-base sm:text-lg md:text-xl bg-[#FFD1DC] text-[#4A4A4A] px-6 py-3 font-bold rounded-lg hover:bg-[#ffb6c1] transition-all duration-300 shadow-md">
          Free Plan
        </button>

        <button className="w-full sm:w-auto text-base sm:text-lg md:text-xl bg-[#FFD700] text-[#4A3000] px-6 py-3 font-bold rounded-lg hover:bg-[#e6c200] transition-all duration-300 shadow-md">
          Upgrade
        </button>
      </div>

      {/* Headline */}
      <h2 className="text-xl sm:text-2xl md:text-3xl text-black font-bold mt-10 mb-6 leading-tight">
        Hi Abhay, how can I help you today?
      </h2>

      {/* Chat Input */}
      <div className="flex items-center w-full sm:w-3/4 lg:w-1/2 bg-[#FFFFFF] rounded-full shadow-lg px-4 py-2 space-x-3">
        <input
          type="text"
          placeholder="Ask me anything..."
          className="flex-grow bg-transparent text-black placeholder-gray-400 focus:outline-none text-sm sm:text-base"
        />

        <input
          id="fileInput"
          type="file"
          className="hidden"
          onChange={handleFileChange}
        />

        <label
          htmlFor="fileInput"
          className="cursor-pointer p-2 text-gray-400 hover:text-white transition"
          title="Attach a file"
        >
          📎
        </label>

        <button
          type="button"
          className="bg-[#1D4645] hover:bg-[#205b5a] text-white rounded-full p-2 px-3 transition shadow-md"
          title="Send message"
        >
          ➤
        </button>
      </div>
      

      {fileName && (
        <p className="mt-3 text-sm text-gray-400">Attached: {fileName}</p>
      )}

      {/* Cards Section */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-10 w-full max-w-6xl pb-20">
        {cards.map((card, index) => (
          <Card
            key={card.id}
            index={index}
            title={card.title}
            image={card.image}
            href={card.href}
            color={card.color}
          />
        ))}
      </div>
    </div>
  );
}

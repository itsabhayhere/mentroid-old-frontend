"use client";
import { useState } from "react";

export default function FlashcardItem({ front, back, color }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="w-full h-56 perspective cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`relative w-full h-full duration-500 transform-style-3d ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT */}
        <div
          className={`absolute w-full h-full flex flex-col items-center justify-center rounded-2xl shadow-xl text-white font-bold p-4 backface-hidden ${color}`}
        >
          <h3 className="text-xl">{front}</h3>
        </div>

        {/* BACK */}
        <div className="absolute w-full h-full flex items-center justify-center rounded-2xl shadow-xl bg-white text-gray-800 p-4 rotate-y-180 backface-hidden">
          <p className="text-base">{back}</p>
        </div>
      </div>
    </div>
  );
}

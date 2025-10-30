"use client";

import { ChevronLeft, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function BrainbattleScreen({ setActive }) {
  const [formData, setFormData] = useState({
    subject: "",
    difficulty: "",
    mode: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { subject, difficulty, mode } = formData;
    if (!subject || !difficulty || !mode) {
      alert("Please select all fields!");
      return;
    }

    // Store selections (optional)
    sessionStorage.setItem("brainBattleData", JSON.stringify(formData));

    // Move to next screen (Quiz page inside dashboard)
    setActive("quiz");
  };

  return (
    <div className="min-h-screen w-full bg-white pb-10">
      {/* Header Section */}
      <div className="flex items-center justify-between w-full max-w-5xl mx-auto px-4 py-4 md:px-10 md:py-8">
        {/* Left side: back + title */}
        <div className="flex items-center space-x-2 md:space-x-3">
          <div
            onClick={() => window.history.back()}
            className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-[#2563EB] rounded cursor-pointer hover:bg-blue-700 transition"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <h1 className="text-xl md:text-3xl font-bold text-[#585858]">
            Brainbattle
          </h1>
        </div>

        {/* Right side: trash icon */}
        <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-gray-100 cursor-pointer hover:bg-red-100 transition">
          <Trash2 className="w-5 h-5 md:w-6 md:h-6 text-[#2563EB] hover:text-red-600 transition" />
        </div>
      </div>

      {/* Banner Image */}
      <div className="relative w-[95%] md:w-[80%] mx-auto h-[220px] md:h-[300px] rounded-xl overflow-hidden">
        <Image
          src="/assets/brainbattle.jpg"
          alt="Brainbattle Banner"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Description Section */}
      <div className="max-w-3xl mx-auto mt-6 px-4 text-center">
        <h3 className="text-lg md:text-2xl font-semibold text-black leading-snug">
          What is this Brain Battle?
        </h3>
        {/* <p className="text-sm md:text-base text-gray-600 mt-3">
          Brainbattle is an exciting quiz-based challenge designed to test your
          logical thinking, general knowledge, and speed. Compete with others
          and track your performance in real-time.
        </p> */}
      </div>

      {/* Subject Selection Section */}
      <div className="max-w-4xl mx-auto mt-10 px-4">
        <form
          className="flex flex-col items-center"
          onSubmit={handleSubmit}
        >
          {/* Dropdowns Row */}
          <div className="flex flex-col md:flex-row gap-4 w-full">
            <select
              name="subject"
              onChange={handleChange}
              className="flex-1 border border-gray-300 rounded-lg p-3 text-sm md:text-base focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Subject</option>
              <option value="Math">Math</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
            </select>

            <select
              name="difficulty"
              onChange={handleChange}
              className="flex-1 border border-gray-300 rounded-lg p-3 text-sm md:text-base focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <select
              name="mode"
              onChange={handleChange}
              className="flex-1 border border-gray-300 rounded-lg p-3 text-sm md:text-base focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Mode</option>
              <option value="Solo">Solo</option>
              <option value="Team">Team</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-10 w-full md:w-auto bg-blue-600 text-white rounded-lg px-8 py-3 text-sm md:text-base hover:bg-blue-700 transition"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

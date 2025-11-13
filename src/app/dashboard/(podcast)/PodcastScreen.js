"use client";

import { useState } from "react";
import { Send, Mic, Search, ArrowLeft } from "lucide-react";
import Image from "next/image";

export default function PodcastScreen({ setActive, setPodcastTopic }) {
  const [topic, setTopic] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim()) {
      setPodcastTopic(topic.trim());
      setActive("podcastDetail");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FFFFFF] flex flex-col">
      {/* Header */}
      {/* <div className="flex items-center gap-3 p-4 sm:p-6 bg-white shadow-sm sticky top-0 z-10">
        <button
          onClick={() => setActive("dashboard")}
          className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors"
          aria-label="Go back to dashboard"
        >
          <ArrowLeft className="h-5 w-5 text-white" />
        </button>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
          Podcast
        </h1>
      </div> */}

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 text-gray-600">
        <div className="w-full max-w-4xl p-4 sm:p-8 md:p-10 border border-gray-200 rounded-3xl bg-white shadow-lg flex flex-col items-center">
          <div className="flex flex-col items-center gap-6 sm:gap-8 w-full">
            {/* Image */}
            <Image
              src="/assets/createpodcast.png"
              alt="Create Podcast"
              width={470}
              height={300}
              className="mx-auto w-[85%] sm:w-[70%] md:w-[470px] h-auto"
              priority
            />

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="relative w-full max-w-xl px-1"
            >
              <div className="flex items-center bg-gradient-to-r from-blue-50 to-indigo-50 border border-gray-300 rounded-full shadow-md px-3 sm:px-4 py-2 sm:py-3 transition-all hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-400">
                <Search className="text-gray-500 w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter your podcast topic..."
                  className="flex-grow bg-transparent text-gray-700 placeholder-gray-500 text-sm sm:text-base focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-1.5 sm:p-2 rounded-full transition-all flex items-center justify-center"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Mic Icon (Voice Input idea) */}
              <button
                type="button"
                className="absolute right-14 sm:right-16 top-1/2 -translate-y-1/2 bg-white border border-gray-200 p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition"
                aria-label="Voice Input"
              >
                <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              </button>
            </form>

            {/* Tip */}
            <div className="text-center text-sm sm:text-base text-gray-500 mt-4 px-2">
              💡 Try asking: <span className="italic">“Create a podcast about climate change.”</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

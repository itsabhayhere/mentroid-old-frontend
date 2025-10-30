"use client";

import { useState } from "react";
import { ChevronLeft, Trash2, Bookmark } from "lucide-react";

export default function QuizScreen({ setActive }) {
  const [answers, setAnswers] = useState({});

  const questions = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    question: `Question ${i + 1}: Select the correct answer.`,
    options: [
      `Option A for Q${i + 1}`,
      `Option B for Q${i + 1}`,
      `Option C for Q${i + 1}`,
      `Option D for Q${i + 1}`,
    ],
  }));
  
  const handleSelect = (qId, option) => {
    setAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted answers:", answers);
    alert("Quiz submitted!");
  };

  return (
    <div className="min-h-screen w-full  flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between w-full max-w-6xl mx-auto px-4 py-4 md:py-8">
        <div className="flex items-center space-x-2 md:space-x-3">
          <div
            onClick={() => setActive("brain")}
            className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-[#2563EB] rounded cursor-pointer hover:bg-blue-700 transition"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <h1 className="text-xl md:text-3xl font-bold text-[#333]">
            Brain Battle
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          <Trash2 className="w-6 h-6 text-[#2563EB] hover:text-red-600 cursor-pointer" />
          <div className="flex items-center bg-white rounded-lg px-3 py-1 shadow text-[#2563EB] font-semibold">
            <span>Your Timer:</span>
            <span className="ml-2">2:59:59</span>
          </div>
        </div>
      </div>

      {/* Quiz Content */}
      <form
        onSubmit={handleSubmit}
        className="flex-1 w-full max-w-6xl mx-auto bg-white rounded-2xl shadow p-6 md:p-10"
      >
        {/* Grid of questions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {questions.map((q) => (
            <div
              key={q.id}
              className="border border-gray-200 rounded-xl p-4 relative"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-sm md:text-base font-semibold text-[#2563EB]">
                  {q.question}
                </h3>
                <Bookmark className="w-4 h-4 text-gray-400 cursor-pointer hover:text-blue-500" />
              </div>

              <div className="flex flex-col space-y-2">
                {q.options.map((opt, idx) => (
                  <label
                    key={idx}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name={`question-${q.id}`}
                      value={opt}
                      checked={answers[q.id] === opt}
                      onChange={() => handleSelect(q.id, opt)}
                      className="accent-[#2563EB] w-4 h-4"
                    />
                    <span className="text-gray-700 text-sm md:text-base">
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination + Submit */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-10">
          <div className="flex space-x-2 mb-4 md:mb-0">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                className={`w-8 h-8 rounded-md text-sm font-medium ${
                  num === 1
                    ? "bg-[#2563EB] text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {num}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="bg-[#2563EB] text-white rounded-lg px-10 py-3 hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

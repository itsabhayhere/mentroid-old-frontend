"use client";

import React, { useRef } from "react";
import {
  BookOpenCheck,
  FlaskConical,
  Route,
  ClipboardList,
  Gamepad2,
  Languages,
} from "lucide-react";

export default function LearningUnderstandsYou() {
  const scrollRef = useRef(null);

  const features = [
    {
      id: 1,
      title: "Fear of English & Grammar",
      desc: "AI language buddy corrects & coaches gently — in Hindi & English.",
      icon: (
        <BookOpenCheck className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
      ),
    },
    {
      id: 2,
      title: "Science & Maths Feel Abstract",
      desc: "Adaptive flashcards, analogies & visuals make ideas click.",
      icon: (
        <FlaskConical className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
      ),
    },
    {
      id: 3,
      title: "No Personalized Path",
      desc: "AI detects weak spots (like 'fractions') & adjusts your plan.",
      icon: <Route className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />,
    },
    {
      id: 4,
      title: "Exam-Focused Learning",
      desc: "Converts chapters to quizzes, summaries, podcasts for real understanding.",
      icon: (
        <ClipboardList className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
      ),
    },
    {
      id: 5,
      title: "Short Attention Span",
      desc: "Turns content into mini games & story explainers.",
      icon: (
        <Gamepad2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
      ),
    },
    {
      id: 6,
      title: "Language Barriers",
      desc: "Every tool bilingual (EN/HI), breaking comprehension gaps.",
      icon: (
        <Languages className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
      ),
    },
  ];

  return (
    <section className="w-full overflow-hidden bg-gradient-to-b from-white to-emerald-50 dark:from-zinc-950 dark:to-zinc-900 py-20 px-6 md:px-12 flex flex-col items-center">
      {/* Heading */}
      <div className="max-w-6xl w-full text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white mb-4">
          Learning That Understands You
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg">
          Personalized solutions for every learner.
        </p>
      </div>

      {/* Cards Section */}
      <div
        ref={scrollRef}
        className="
          flex flex-wrap justify-center
          md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3
          gap-6
          overflow-visible
          cursor-default">
        {features.map((item) => (
          <div
            key={item.id}
            className="flex-shrink-0 w-full sm:w-[320px] md:w-full bg-white/70 dark:bg-zinc-900/60 border border-emerald-100 dark:border-zinc-700 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 backdrop-blur-md"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 dark:bg-zinc-800">
                {item.icon}
              </div>
              <h3 className="font-semibold text-lg text-zinc-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

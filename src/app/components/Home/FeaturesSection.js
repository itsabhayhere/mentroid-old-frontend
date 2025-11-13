"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Brain,
  Sparkles,
  PenTool,
  Gamepad,
  Languages,
  Users,
  Target,
  Lightbulb,
  ClipboardList,
} from "lucide-react";

const FeaturesSection = () => {
  const [activeTab, setActiveTab] = useState("students");

  const featuresData = {
    students: [
      {
        icon: <BookOpen className="w-7 h-7 text-emerald-500" />,
        title: "Fear of English & Grammar",
        desc: "AI language buddy corrects & coaches gently — in Hindi & English.",
      },
      {
        icon: <Brain className="w-7 h-7 text-emerald-500" />,
        title: "Science & Maths Feel Abstract",
        desc: "Adaptive flashcards, analogies & visuals make ideas click.",
      },
      {
        icon: <Sparkles className="w-7 h-7 text-emerald-500" />,
        title: "No Personalized Path",
        desc: "AI detects weak spots (like 'fractions') & adjusts your plan.",
      },
      {
        icon: <Target className="w-7 h-7 text-emerald-500" />,
        title: "Exam-Focused Learning",
        desc: "Converts chapters to quizzes, summaries & quick revisions.",
      },
      {
        icon: <Gamepad className="w-7 h-7 text-emerald-500" />,
        title: "Short Attention Span",
        desc: "Turns content into mini games & story experiences.",
      },
      {
        icon: <Languages className="w-7 h-7 text-emerald-500" />,
        title: "Language Barriers",
        desc: "Every tool bilingual (EN/HI) — bridging language gaps.",
      },
    ],

    teachers: [
      {
        icon: <ClipboardList className="w-7 h-7 text-emerald-500" />,
        title: "Track Student Progress",
        desc: "AI analytics dashboard shows performance by topic and chapter.",
      },
      {
        icon: <PenTool className="w-7 h-7 text-emerald-500" />,
        title: "Simplify Assessments",
        desc: "Auto-generated quizzes, worksheets, and instant evaluations.",
      },
      {
        icon: <Lightbulb className="w-7 h-7 text-emerald-500" />,
        title: "Smart Teaching Aids",
        desc: "Get visual aids and bilingual explanations for complex concepts.",
      },
      {
        icon: <Sparkles className="w-7 h-7 text-emerald-500" />,
        title: "AI Suggestions",
        desc: "MentoroidAI suggests custom lessons based on student behavior.",
      },
      {
        icon: <Gamepad className="w-7 h-7 text-emerald-500" />,
        title: "Interactive Classes",
        desc: "Gamified content keeps engagement high during lessons.",
      },
      {
        icon: <BookOpen className="w-7 h-7 text-emerald-500" />,
        title: "Curriculum Support",
        desc: "Aligned with CBSE, ICSE & all major boards.",
      },
    ],

    parents: [
      {
        icon: <Users className="w-7 h-7 text-emerald-500" />,
        title: "Monitor Learning Progress",
        desc: "Real-time insights on your child’s growth & daily activities.",
      },
      {
        icon: <Target className="w-7 h-7 text-emerald-500" />,
        title: "AI Progress Reports",
        desc: "Weekly personalized reports tracking strengths & improvement areas.",
      },
      {
        icon: <Lightbulb className="w-7 h-7 text-emerald-500" />,
        title: "Smart Notifications",
        desc: "Get instant alerts for new lessons, tests, or milestones.",
      },
      {
        icon: <Sparkles className="w-7 h-7 text-emerald-500" />,
        title: "Balanced Screen Time",
        desc: "AI tracks study vs play time and keeps it healthy.",
      },
      {
        icon: <Gamepad className="w-7 h-7 text-emerald-500" />,
        title: "Gamified Rewards",
        desc: "Children earn stars and badges for completing lessons.",
      },
      {
        icon: <Languages className="w-7 h-7 text-emerald-500" />,
        title: "Bilingual Parent Portal",
        desc: "View reports and progress in both Hindi & English.",
      },
    ],
  };

  const features = featuresData[activeTab];

  return (
    <section
      id="features"
      className="w-full bg-gradient-to-b from-white to-emerald-50 dark:from-zinc-950 dark:to-zinc-900 py-16 sm:py-20 px-4 sm:px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-10">
          Who We Empower
        </h2>

        {/* --- Scrollable Tabs --- */}
        <div className="flex overflow-x-auto justify-start sm:justify-center gap-3 sm:gap-6 mb-10 scrollbar-hide">
          {["students", "teachers", "parents"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap px-5 py-2 sm:px-7 sm:py-3 rounded-full font-semibold transition-all duration-300 text-sm sm:text-base
                ${
                  activeTab === tab
                    ? "bg-emerald-500 text-white shadow-md scale-105"
                    : "bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-emerald-100 dark:hover:bg-zinc-700"
                }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* --- Features Grid --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-zinc-800 border border-emerald-100 dark:border-zinc-700 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

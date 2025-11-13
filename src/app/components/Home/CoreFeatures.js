"use client";

import React from "react";
import {
  BookOpen,
  Calculator,
  Brain,
  Headphones,
  PenLine,
  BarChart3,
  ClipboardList,
  Sparkles,
} from "lucide-react"; // modern lightweight SVG icons

export default function CoreFeatures() {
  const features = [
    {
      title: "Explore Subjects",
      desc: "Discover any topic — AI curates your learning path.",
      icon: <BookOpen className="w-8 h-8 text-emerald-500" />,
    },
    {
      title: "Homework Helper",
      desc: "Upload a photo, get guided help (no direct answers).",
      icon: <Calculator className="w-8 h-8 text-yellow-500" />,
    },
    {
      title: "Concept Clarifier",
      desc: "Understand tough topics in 4 ways — text, analogy, visual, real-life.",
      icon: <Brain className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "Podcast Mode",
      desc: "Listen to lessons — even offline.",
      icon: <Headphones className="w-8 h-8 text-purple-500" />,
    },
    {
      title: "Writing Lab",
      desc: "Essay, story, or letter? AI helps, teaches grammar, and enhances clarity.",
      icon: <PenLine className="w-8 h-8 text-pink-500" />,
    },
    {
      title: "Progress Dashboard",
      desc: "See strengths, weaknesses & growth.",
      icon: <BarChart3 className="w-8 h-8 text-cyan-500" />,
    },
    {
      title: "Teacher Toolkit",
      desc: "Lesson plans, rubrics, and student insights in one click.",
      icon: <ClipboardList className="w-8 h-8 text-orange-500" />,
    },
    {
      title: "AI Tutor",
      desc: "24/7 personalized learning companion.",
      icon: <Sparkles className="w-8 h-8 text-amber-400" />,
    },
  ];

  return (
    <section className="w-full bg-[#F9FAFB] dark:bg-zinc-950 py-20 px-6 md:px-12 flex flex-col items-center">
      <div className="max-w-6xl w-full text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white mb-12">
          Core <span className="text-emerald-500">Features</span>
        </h2>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col items-start justify-start text-left hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div className="p-3 rounded-xl mb-4 bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg text-zinc-900 dark:text-white mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

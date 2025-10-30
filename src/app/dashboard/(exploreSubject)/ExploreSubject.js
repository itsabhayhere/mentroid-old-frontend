"use client";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Card from "../components/Card";

export default function ExploreSubject() {
  const router = useRouter();
  
  const cards = [
    { id: 1, title: "Maths", image: "https://cdn-icons-png.flaticon.com/512/4904/4904198.png", color: "from-pink-500 to-pink-700" },
    { id: 2, title: "English", image: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png", color: "from-green-500 to-emerald-700" },
    { id: 3, title: "Social Science", image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", color: "from-blue-500 to-indigo-700" },
    { id: 4, title: "Mathematics", image: "https://cdn-icons-png.flaticon.com/512/201/201623.png", color: "from-yellow-500 to-amber-700" },
    { id: 5, title: "Science", image: "https://cdn-icons-png.flaticon.com/512/201/201623.png", color: "from-purple-500 to-amber-700" },
  ];

  const handleCardClick = (subject) => {
    router.push(`/dashboard?active=subjectChat&subject=${encodeURIComponent(subject)}`);
  };

  return (
    <div className="relative w-full min-h-screen bg-white overflow-visible">
      {/* Top Bar */}
      <div className="flex items-center justify-between w-full max-w-5xl mx-auto px-3 py-3 sm:px-4 sm:py-4 md:px-10 md:py-8 relative z-10">
        <div className="flex items-center space-x-2 sm:space-x-2 md:space-x-3">
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-[#2563EB] rounded hover:bg-blue-700 transition flex-shrink-0"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
          </button>
          <h1 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold text-[#585858] truncate">
            Explore Subjects
          </h1>
        </div>
      </div>

      {/* Top Right Overflow Image */}
      <div className="absolute top-0 right-0 w-[180px] h-[150px] sm:w-[250px] sm:h-[200px] md:w-[400px] md:h-[320px] lg:w-[500px] lg:h-[400px] overflow-visible pointer-events-none">
        <Image
          src="/assets/exploresubject.png"
          alt="Explore Subjects Banner"
          fill
          className="object-contain pointer-events-none"
          priority
        />
      </div>

      {/* Cards Section */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mt-6 sm:mt-8 md:mt-10 w-full max-w-6xl mx-auto px-3 sm:px-4 pb-8 sm:pb-12 md:pb-16">
        {cards.map((card, index) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(card.title)}
            className="cursor-pointer w-[calc(50%-0.375rem)] sm:w-auto"
          >
            <Card
              index={index}
              title={card.title}
              image={card.image}
              color={card.color}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
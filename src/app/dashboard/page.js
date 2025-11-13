"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import Sidebar from "../components/Sidebar";
import DashboardScreen from "../components/DashboardScreen";
import OnboardScreen from "./(onboarding)/OnboardingScreen";
import BrainbattleScreen from "./(brainbattle)/BrainbattleScreen";
import QuizScreen from "./(brainbattle)/QuizScreen";
import ExploreSubject from "./(exploreSubject)/ExploreSubject";
import SubjectChatScreen from "./(exploreSubject)/SubjectChatScreen";
import PodcastScreen from "./(podcast)/PodcastScreen";
import PodcastDetailScreen from "./(podcast)/PodcastDetailScreen";
import SummarizerScreen from "./(summarizer)/SummarizerScreen";
import SummarizeScreen from "./(summarizer)/SummarizeScreen";
import TopBar from "../components/TopBar/TopBar";

// ✅ Create a child component that uses useSearchParams
function DashboardContent() {
  const searchParams = useSearchParams();

  const [active, setActive] = useState("dashboard");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [podcastTopic, setPodcastTopic] = useState("");

  // 🔒 Client-side session check
  useEffect(() => {
    const userCookie = Cookies.get("user");
    if (!userCookie) {
      window.location.href = "/login";
    } else {
      setIsLoading(false);
    }
  }, []);

  // 🔄 Handle query params
  useEffect(() => {
    const activeParam = searchParams.get("active");
    const subjectParam = searchParams.get("subject");

    if (activeParam) setActive(activeParam);
    if (subjectParam) setSelectedSubject(subjectParam);
  }, [searchParams]);

  // 📍 Update active state & URL
  const handleSetActive = (value) => {
    setActive(value);
    if (value !== "subjectChat") {
      window.history.pushState({}, "", `/dashboard?active=${value}`);
    }
  };

  // 🧠 Screen switcher
  const renderContent = () => {
    switch (active) {
      case "dashboard":
        return <DashboardScreen />;
      case "onboarding":
        return <OnboardScreen />;
      case "brain":
        return <BrainbattleScreen setActive={handleSetActive} />;
      case "quiz":
        return <QuizScreen setActive={handleSetActive} />;
      case "explore":
        return <ExploreSubject />;
      case "podcast":
        return (
          <PodcastScreen
            setActive={handleSetActive}
            setPodcastTopic={setPodcastTopic}
          />
        );
      case "podcastDetail":
        return (
          <PodcastDetailScreen
            topic={podcastTopic}
            setActive={handleSetActive}
          />
        );
      case "subjectChat":
        return (
          <SubjectChatScreen
            subject={selectedSubject}
            setActive={handleSetActive}
          />
        );
      case "summarize":
        return <SummarizerScreen setActive={handleSetActive} />;
      case "summarizeView":
        return <SummarizeScreen setActive={handleSetActive} />;
      default:
        return <div className="text-xl p-8">Coming soon...</div>;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        Checking session...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#FFFFFF] text-black overflow-hidden">
      {/* Sidebar */}
      <Sidebar active={active} setActive={handleSetActive} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* TopBar - Fixed at top */}
        <div className="flex-shrink-0 p-4 bg-[#FFFFFF]">
          <TopBar active={active}  />
        </div>
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#173837] scrollbar-track-transparent">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

// ✅ The actual exported page — Suspense wrapper here
export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-6 text-gray-400">Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
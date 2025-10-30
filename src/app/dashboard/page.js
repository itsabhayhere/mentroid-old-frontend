import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import Sidebar from "./components/Sidebar";
import DashboardScreen from "./components/DashboardScreen";
import OnboardScreen from "./(onboarding)/OnboardingScreen";
import BrainbattleScreen from "./(brainbattle)/BrainbattleScreen";
import QuizScreen from "./(brainbattle)/QuizScreen";
import ExploreSubject from "./(exploreSubject)/ExploreSubject";
import SubjectChatScreen from "./(exploreSubject)/SubjectChatScreen";
import PodcastScreen from "./(podcast)/PodcastScreen";
import PodcastDetailScreen from "./(podcast)/PodcastDetailScreen";
import SummarizerScreen from "./(summarizer)/SummarizerScreen";
import SummarizeScreen from "./(summarizer)/SummarizeScreen";

export default function DashboardPage() {
  const searchParams = useSearchParams();

  const [active, setActive] = useState("dashboard");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 🎙️ Podcast state
  const [podcastTopic, setPodcastTopic] = useState("");

  // ✅ Client-side protection
  useEffect(() => {
    const userCookie = Cookies.get("user");

    if (!userCookie) {
      window.location.href = "/login";
    } else {
      setIsLoading(false);
    }
  }, []);

  // 🔄 Handle params
  useEffect(() => {
    const activeParam = searchParams.get("active");
    const subjectParam = searchParams.get("subject");

    if (activeParam) setActive(activeParam);
    if (subjectParam) setSelectedSubject(subjectParam);
  }, [searchParams]);

  // ✅ Update active tab and URL
  const handleSetActive = (value) => {
    setActive(value);
    if (value !== "subjectChat") {
      window.history.pushState({}, "", `/dashboard?active=${value}`);
    }
  };

  // ✅ Screen switcher (renders the active screen)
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
    <div className="flex h-screen bg-gray-50 text-black overflow-hidden">
      <Sidebar active={active} setActive={handleSetActive} />
      <div className="flex-1 flex flex-col overflow-y-auto scrollbar-thin scrollbar-thumb-[#173837] scrollbar-track-transparent pt-safe md:pt-0 mt-[60px] md:mt-0">
        {/* Wrap the main content with Suspense */}
        <Suspense fallback={<div>Loading...</div>}>
          {renderContent()}
        </Suspense>
      </div>
    </div>
  );
}

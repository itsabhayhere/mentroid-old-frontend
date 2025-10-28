"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardScreen from "./components/DashboardScreen";

export default function DashboardPage() {
  const [active, setActive] = useState("dashboard");

  const renderContent = () => {
    switch (active) {
      case "dashboard":
        return <DashboardScreen />;
      default:
        return <div className="text-white text-xl p-8">Coming soon...</div>;
    }
  };

  return (
    <div className="flex h-screen bg-[#0d2625] text-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar active={active} setActive={setActive} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-y-auto scrollbar-thin scrollbar-thumb-[#173837] scrollbar-track-transparent">
        {renderContent()}
      </div>
    </div>
  );
}

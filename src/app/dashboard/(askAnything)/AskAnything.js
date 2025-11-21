'use client';
import { useState } from "react";
import Card from "../../components/Card";

export default function AskAnything({ user, setActive, setInitialMessage, router }) {
  const [input, setInput] = useState("");

  const handleSendMessage = () => {
    if (!input.trim()) return;

    setInitialMessage(input);
    setActive("chat");
    router.push("/dashboard?active=chat"); // ⭐ required navigation
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const cards = [
    { id: 1, title: "Flashcards", image: "...", href: "/flashcards", color: "from-pink-500 to-pink-700" },
    { id: 2, title: "AI Chatbot", image: "...", href: "/chatbot", color: "from-green-500 to-emerald-700" },
    { id: 3, title: "Practice Tests", image: "...", href: "/tests", color: "from-blue-500 to-indigo-700" },
    { id: 4, title: "Learning Roadmap", image: "...", href: "/roadmap", color: "from-yellow-500 to-amber-700" },
  ];

  return (
    <div className="flex flex-col items-center min-h-screen px-6 py-20 text-white bg-gradient-to-br from-slate-50 to-slate-100">
      <h2 className="text-2xl md:text-3xl text-black font-bold mt-10 mb-6">
        Hi {user?.name || 'Abhay'}, how can I help you today?
      </h2>

      <div className="flex items-center w-full sm:w-3/4 lg:w-1/2 bg-white rounded-full shadow-lg px-4 py-2 gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          type="text"
          placeholder="Ask me anything..."
          className="flex-grow text-black bg-transparent focus:outline-none"
        />

        <button
          onClick={handleSendMessage}
          className="bg-[#1D4645] text-white rounded-full p-2 px-3 hover:bg-[#2a5a58] transition-colors"
        >
          ➤
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-6 mt-10 w-full max-w-6xl pb-20">
        {cards.map((card, index) => (
          <Card key={card.id} index={index} {...card} />
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { Send, Bot, User } from "lucide-react";

// CLEANING FUNCTION — removes all markdown, artifacts, symbols
const cleanResponse = (text) => {
  return text
    .replace(/^data:\s*/gi, "")                 // remove "data:"
    .replace(/[>#*`_~]/g, "")                   // remove markdown symbols
    .replace(/---/g, "")                        // remove separators
    .replace(/\s{2,}/g, " ")                    // remove double spaces
    .replace(/\n{2,}/g, "\n")                   // fix double newlines
    .replace(/([a-z])([A-Z])/g, "$1 $2")        // fix stuck words
    .replace(/\.(?=[A-Z])/g, ". ")              // fix punctuation
    .replace(/,([A-Z])/g, ", $1")               // fix commas
    .replace(/([^\s])\(/g, "$1 (")              // fix left parens
    .replace(/\)([A-Z])/g, ") $1")              // fix right parens
    .replace(/\s+/g, " ")                       // collapse spaces
    .trim();
};

function ChatComponent({ initialMessage = "" }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState(initialMessage);
  const [streamText, setStreamText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (initialMessage) sendMessage(initialMessage);
  }, [initialMessage]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamText]);

  const sendMessage = async (text) => {
    if (!text.trim() || isStreaming) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setStreamText("");
    setIsStreaming(true);

    try {
      const response = await fetch(
        "/api/stream",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            user_id: "user_12345",
            subject: "General",
            topic: "",
            websearch: false,
          }),
        }
      );

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let full = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const ln of lines) {
          const cleaned = cleanResponse(ln);
          if (!cleaned) continue;

          full += cleaned + " ";
          setStreamText((prev) => prev + cleaned + " ");
        }
      }

      full = cleanResponse(full);

      setMessages((prev) => [...prev, { role: "assistant", text: full }]);
      setStreamText("");
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">

      {/* CHAT WINDOW */}
      <div className="flex-grow overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-4">

          {/* Empty state */}
          {messages.length === 0 && !streamText && (
            <div className="text-center py-16">
              <div className="w-14 h-14 bg-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-slate-800 mb-2">
                Welcome to Mentoroid AI
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Ask anything and I will answer in clean, readable text.
              </p>
            </div>
          )}

          {/* MESSAGES */}
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && (
                <div className="w-7 h-7 bg-teal-600 rounded-md flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                  m.role === "user"
                    ? "bg-teal-600 text-white"
                    : "bg-white text-slate-800 border border-slate-200"
                }`}
              >
                {m.text}
              </div>

              {m.role === "user" && (
                <div className="w-7 h-7 bg-slate-700 rounded-md flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}

          {/* STREAMING TEXT */}
          {streamText && (
            <div className="flex gap-3 justify-start">
              <div className="w-7 h-7 bg-teal-600 rounded-md flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4 text-white" />
              </div>

              <div className="max-w-[80%] rounded-2xl px-4 py-3 bg-white text-slate-800 border border-slate-200 shadow-sm">
                {streamText}
                <span className="inline-block w-1 h-4 bg-teal-600 ml-1 animate-pulse rounded" />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* INPUT */}
      <div className="bg-white border-t border-slate-200 px-4 py-3 shadow-sm">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 bg-slate-50 rounded-xl border border-slate-200 p-1.5">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isStreaming}
              className="flex-grow bg-transparent outline-none px-3 py-2 resize-none text-sm max-h-32"
              placeholder="Type your message here..."
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isStreaming}
              className="bg-teal-600 text-white rounded-lg p-2 shadow-sm hover:bg-teal-700 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-500 text-center mt-1">
            Press Enter to send • Shift+Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}

// WRAPPER
export default function ChatPageWrapper({ initialMessage = "" }) {
  return (
    <Suspense fallback={<div className="p-6 text-center">Loading chat...</div>}>
      <ChatComponent initialMessage={initialMessage} />
    </Suspense>
  );
}

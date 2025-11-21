"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { Send, Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/* ============================================================
   CLEAN STREAMED TEXT
   ============================================================ */
   const cleanResponse = (text) => {
    if (!text) return "";
  
    return text
      // Remove SSE prefixes
      .replace(/^data:\s*/gim, "")
      .replace(/data:\s*/g, "")
  
      // Remove unwanted artifacts
      .replace(/<\|.*?\|>/g, "")
      .replace(/\[DONE\]/g, "")
      .replace(/null/g, "")
  
      // Fix ONLY accidental broken words (single space between letters)
      // "pho to synthesis" → "photosynthesis"
      .replace(/([a-zA-Z])\s(?=[a-zA-Z])/g, "$1")
  
      // KEEP REAL WORD SPACES
      // Ensure a space between sentences
      .replace(/\.([A-Z])/g, ". $1")
  
      // Keep spacing correct
      .replace(/([a-z])([A-Z])/g, "$1 $2")
  
      // Remove excessive line breaks
      .replace(/\n{3,}/g, "\n\n")
      .replace(/\n{2,}/g, "\n\n")
  
      // Remove double spaces
      .replace(/\s{2,}/g, " ")
  
      .trim();
  };
  

/* ============================================================
   MAIN CHAT COMPONENT
   ============================================================ */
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

  /* ============================================================
     SEND MESSAGE
     ============================================================ */
  const sendMessage = async (text) => {
    if (!text.trim() || isStreaming) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setStreamText("");
    setIsStreaming(true);

    try {
      const response = await fetch("/api/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          user_id: "user_12345",
          subject: "General",
          topic: "",
          websearch: false,
        }),
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let full = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const cleaned = cleanResponse(chunk);

        if (cleaned.length > 0) {
          full += cleaned;
          setStreamText(full);
        }
      }

      full = cleanResponse(full);
      setMessages((prev) => [...prev, { role: "assistant", text: full }]);
      setStreamText("");

    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Sorry, something went wrong. Please try again." },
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

  /* ============================================================
     RENDER UI
     ============================================================ */
  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* CHAT WINDOW */}
      <div className="flex-grow overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-6">

          {/* EMPTY STATE */}
          {messages.length === 0 && !streamText && (
            <div className="text-center py-16 opacity-80">
              <div className="w-14 h-14 bg-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Welcome to Mentoroid AI</h2>
              <p className="text-sm text-slate-600">Ask anything and I’ll reply instantly.</p>
            </div>
          )}

          {/* RENDERED MESSAGES */}
          {messages.map((m, i) => (
            <MessageBubble key={i} role={m.role} text={m.text} />
          ))}

          {/* STREAMING MESSAGE */}
          {streamText && <MessageBubble role="assistant" text={streamText} isStreaming={true} />}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* INPUT BAR */}
      <div className="bg-white border-t px-4 py-3 shadow-sm">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-end gap-2 bg-slate-50 rounded-xl border p-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isStreaming}
              placeholder="Type your message..."
              className="flex-grow bg-transparent resize-none outline-none p-2 text-sm max-h-32"
            />

            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isStreaming}
              className="bg-teal-600 text-white rounded-lg p-2 hover:bg-teal-700 disabled:opacity-40"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-center text-slate-500 mt-1">
            Press Enter to send • Shift+Enter for new line
          </p>
        </div>
      </div>

    </div>
  );
}

/* ============================================================
   MESSAGE BUBBLE
   ============================================================ */
function MessageBubble({ role, text, isStreaming }) {
  return (
    <div className={`flex gap-3 ${role === "user" ? "justify-end" : "justify-start"}`}>

      {role === "assistant" && (
        <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
          <Bot className="text-white w-5 h-5" />
        </div>
      )}

      <div
        className={`max-w-[85%] rounded-2xl px-5 py-4 shadow-sm ${
          role === "user"
            ? "bg-teal-600 text-white"
            : "bg-white border border-slate-200 text-slate-800"
        }`}
      >
        {/* ASSISTANT MESSAGES → MARKDOWN */}
        {role === "assistant" ? (
          <div className="prose prose-slate prose-sm max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {text}
            </ReactMarkdown>
          </div>
        ) : (
          text
        )}

        {isStreaming && (
          <span className="inline-block w-2 h-4 bg-teal-600 ml-1 animate-pulse rounded"></span>
        )}
      </div>

      {role === "user" && (
        <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
          <User className="text-white w-5 h-5" />
        </div>
      )}
    </div>
  );
}

/* ============================================================
   WRAPPER
   ============================================================ */
export default function ChatPageWrapper({ initialMessage = "" }) {
  return (
    <Suspense fallback={<div className="p-6 text-center">Loading chat...</div>}>
      <ChatComponent initialMessage={initialMessage} />
    </Suspense>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Send, Mic, Search } from "lucide-react";
import Image from "next/image";
import axios from "axios";

export default function PodcastScreen({ setActive, setPodcastTopic, setPodcastData ,user}) {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [sessionId, setSessionId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError("Please enter a topic");
      return;
    }

    setLoading(true);
    setError("");
    setStatus("Starting podcast generation...");

    try {
      const res = await axios.post("/api/podcast/generate", {
        topic: topic.trim(),
        subject: "General",
        grade_level: "Grade 9",
        student_name: user.name,
      });

      const data = res.data;

      if (data?.session_id) {
        setSessionId(data.session_id);
        setPodcastTopic(topic.trim());
        setStatus("Podcast generation started...");
      } else {
        setError("Failed to start podcast generation.");
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || "Error starting podcast.");
      setLoading(false);
    }
  };

  // Polling for podcast status
  useEffect(() => {
    if (!sessionId) return;

    const interval = setInterval(async () => {
      try {
        const res = await axios.get(`/api/podcast/status/${sessionId}`);
        const data = res.data;

        if (data?.status) {
          setStatus(data.message || "Generating...");

          if (data.status === "completed") {
            clearInterval(interval);
            setStatus("Podcast generation completed! 🎉");
            setLoading(false);
          
            const podcastPayload = {
              audioUrl: data.audio_url,
              scriptUrl: data.script_url,
              topic: data.topic,
              subject: data.subject,
              studentName: data.student_name,
              format: data.format,
              quality: data.quality,
            };
          
            // console.log("Setting podcast data:", podcastPayload); // ✅ log it
          
            setPodcastData(podcastPayload);
          
            setActive("podcastDetail");
          }
          
        }
      } catch (err) {
        console.error("Status fetch error:", err);
        setError("Failed to fetch podcast status.");
        clearInterval(interval);
        setLoading(false);
      }
    }, 2000); // poll every 2 seconds

    return () => clearInterval(interval);
  }, [sessionId, setActive, setPodcastData]);

  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 text-gray-600">
        <div className="w-full max-w-4xl p-2 sm:p-8 md:p-2 border border-gray-200 rounded-3xl bg-white shadow-lg flex flex-col items-center">
          <div className="flex flex-col items-center gap-6 sm:gap-8 w-full">
            <Image
              src="/assets/createpodcast.png"
              alt="Create Podcast"
              width={470}
              height={300}
              className="mx-auto w-[85%] sm:w-[70%] md:w-[470px] h-auto"
              priority
            />

            <form onSubmit={handleSubmit} className="relative w-full max-w-xl px-1">
              <div className="flex items-center bg-gradient-to-r from-blue-50 to-indigo-50 border border-gray-300 rounded-full shadow-md px-3 sm:px-4 py-2 sm:py-3 transition-all hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-400">
                <Search className="text-gray-500 w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter your podcast topic..."
                  className="flex-grow bg-transparent text-gray-700 placeholder-gray-500 text-sm sm:text-base focus:outline-none"
                  disabled={loading}
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-1.5 sm:p-2 rounded-full transition-all flex items-center justify-center"
                  disabled={loading}
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              <button
                type="button"
                className="absolute right-14 sm:right-16 top-1/2 -translate-y-1/2 bg-white border border-gray-200 p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition"
                aria-label="Voice Input"
              >
                <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              </button>
            </form>

            <div className="text-center text-sm sm:text-base text-gray-500 mt-4 px-2">
              💡 Try asking: <span className="italic">“Create a podcast about climate change.”</span>
            </div>

            {status && <div className="text-green-600 text-sm mt-2 text-center px-2">{status}</div>}
            {error && <div className="text-red-500 text-sm mt-2 text-center px-2">{error}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

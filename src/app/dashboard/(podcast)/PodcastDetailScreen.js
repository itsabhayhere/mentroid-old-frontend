"use client";
import { useRef, useState, useEffect } from "react";
import { ArrowLeft, Play, Pause, Volume2 } from "lucide-react";

export default function PodcastDetailScreen({ topic, setActive }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  // Format seconds to mm:ss
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
      .toString()
      .padStart(2, "0");
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };
  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };
    const setAudioDuration = () => setDuration(audio.duration);
    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", setAudioDuration);
    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", setAudioDuration);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 sm:p-6 bg-white shadow-sm sticky top-0 z-10">
        <button
          onClick={() => setActive("podcast")}
          className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-white" />
        </button>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
          Podcast
        </h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-gray-700 py-8">
        <div className="min-h-[85vh] w-full max-w-4xl bg-white rounded-3xl shadow-lg p-6 sm:p-10 text-center">
          {/* Podcast Title */}
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-4">
            🎙️ Podcast for: {topic}
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base text-gray-600 mb-8">
            Here you can show AI-generated podcast scripts, audio previews, or uploaded features.
          </p>

          {/* 🎵 Custom Audio Player */}
          <div className="max-w-3xl mx-auto mb-10 p-6 bg-gray-100 rounded-2xl shadow-inner">
            <audio ref={audioRef} src="/assets/sample-podcast.mp3" preload="metadata" />

            <div className="flex items-center justify-between mb-3">
              <button
                onClick={togglePlay}
                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 ml-1" />
                )}
              </button>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Volume2 className="w-4 h-4" />
                <span>{formatTime(currentTime)}</span> /{" "}
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative w-full h-2 bg-gray-300 rounded-full overflow-hidden cursor-pointer">
              <div
                className="absolute top-0 left-0 h-2 bg-blue-600 transition-all duration-150"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* 📝 Podcast Notes */}
          <div className="h-[60vh] overflow-y-auto text-left bg-gray-50 p-6 rounded-2xl border border-gray-200 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">
              📝 Podcast Notes
            </h3>

            <ul className="list-disc list-inside text-gray-600 text-sm sm:text-base space-y-3">
              <li>🎧 Introduction to today’s topic and its key highlights.</li>
              <li>💡 Deep dive into the core concepts and real-world use cases.</li>
              <li>🧠 Expert insights, Q&A, and audience interaction moments.</li>
              <li>📚 Summary of learning points and actionable takeaways.</li>
              <li>🔗 Recommended resources for further exploration.</li>
              <li>🎯 Closing thoughts and teaser for the next episode.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

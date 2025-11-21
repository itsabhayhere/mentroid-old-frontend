"use client";
import { useRef, useState, useEffect } from "react";
import { ArrowLeft, Play, Pause, Volume2, Download, FileText, Music } from "lucide-react";
import axios from "axios";

export default function PodcastDetailScreen({ data, setActive }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [scriptContent, setScriptContent] = useState(null);
  const [scriptLoading, setScriptLoading] = useState(true);
  const [downloading, setDownloading] = useState({ audio: false, script: false });

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60).toString().padStart(2, "0");
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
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

  // Download Audio
  const downloadAudio = async () => {
    if (!data?.audioUrl) return;
    setDownloading(prev => ({ ...prev, audio: true }));
  
    try {
      const sessionId = data.audioUrl.split('/').pop();
      const audioUrl = `/api/podcast/audio/${sessionId}`;
  
      const response = await fetch(audioUrl);
  
      if (!response.ok) throw new Error("Failed to download audio");
  
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
  
      const link = document.createElement("a");
      link.href = url;
      link.download = `${data.topic || "podcast"}.wav`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  
      window.URL.revokeObjectURL(url);
  
    } catch (err) {
      console.error("Failed to download audio:", err);
      alert("Failed to download audio. Please try again.");
    } finally {
      setDownloading(prev => ({ ...prev, audio: false }));
    }
  };
  
  // Download Script
  const downloadScript = async () => {
    if (!data?.scriptUrl) return;
    setDownloading(prev => ({ ...prev, script: true }));
    
    try {
      const sessionId = data.scriptUrl.split('/').pop();
      const scriptUrl = `/api/podcast/script/${sessionId}`;
      
      const response = await axios.get(scriptUrl);
      let content = '';
      
      if (typeof response.data === 'object' && response.data.script) {
        content = response.data.script;
      } else if (typeof response.data === 'string') {
        content = response.data;
      } else {
        content = JSON.stringify(response.data, null, 2);
      }
      
      const blob = new Blob([content], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `${data.topic || 'podcast'}_script.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download script:", err);
      alert("Failed to download script. Please try again.");
    } finally {
      setDownloading(prev => ({ ...prev, script: false }));
    }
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

  useEffect(() => {
    const fetchScript = async () => {
      if (!data?.scriptUrl) {
        setScriptLoading(false);
        setScriptContent("No script URL available.");
        return;
      }

      setScriptLoading(true);
      const sessionId = data.scriptUrl.split('/').pop();
      const apiUrl = `/api/podcast/script/${sessionId}`;

      try {
        const res = await axios.get(apiUrl);
        if (!res.data) {
          setScriptContent("Script is empty.");
        } else if (typeof res.data === 'object' && res.data.script) {
          setScriptContent(res.data.script);
        } else if (typeof res.data === 'string') {
          setScriptContent(res.data);
        } else if (typeof res.data === 'object') {
          setScriptContent(JSON.stringify(res.data, null, 2));
        } else {
          setScriptContent(String(res.data));
        }
      } catch (err) {
        console.error("Failed to fetch script:", err);
        setScriptContent(`Failed to load script: ${err.message}`);
      } finally {
        setScriptLoading(false);
      }
    };

    fetchScript();
  }, [data]);

  if (!data) return <div className="flex items-center justify-center h-screen">Loading...</div>;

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
            🎙️ Podcast Topic: {data.topic}
          </h2>

          {/* Metadata */}
          <p className="text-sm sm:text-base text-gray-600 mb-2">
            Subject: {data.subject} | Student: {data.studentName}
          </p>
          <p className="text-sm sm:text-base text-gray-600 mb-4">
            Format: {data.format} ({data.quality})
          </p>

          {/* Download Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <button
              onClick={downloadAudio}
              disabled={downloading.audio || !data?.audioUrl}
              className="flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-full font-medium transition-all shadow-md hover:shadow-lg"
            >
              {downloading.audio ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Music className="w-5 h-5" />
              )}
              {downloading.audio ? "Downloading..." : "Download Audio"}
            </button>
            
            <button
              onClick={downloadScript}
              disabled={downloading.script || !data?.scriptUrl}
              className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-full font-medium transition-all shadow-md hover:shadow-lg"
            >
              {downloading.script ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <FileText className="w-5 h-5" />
              )}
              {downloading.script ? "Downloading..." : "Download Script"}
            </button>
          </div>

          {/* Audio Player */}
          <div className="max-w-3xl mx-auto mb-10 p-6 bg-gray-100 rounded-2xl shadow-inner">
            <audio
              ref={audioRef}
              src={`https://mentoroid-production.up.railway.app/${data.audioUrl}`}
              preload="metadata"
            />

            <div className="flex items-center justify-between mb-3">
              <button
                onClick={togglePlay}
                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
              </button>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Volume2 className="w-4 h-4" />
                <span>{formatTime(currentTime)}</span> / <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div
              className="relative w-full h-2 bg-gray-300 rounded-full overflow-hidden cursor-pointer"
              onClick={(e) => {
                const audio = audioRef.current;
                if (!audio) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const newTime = (clickX / rect.width) * audio.duration;
                audio.currentTime = newTime;
              }}
            >
              <div
                className="absolute top-0 left-0 h-2 bg-blue-600 transition-all duration-150"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Podcast Script / Notes */}
          <div className="h-[50vh] overflow-y-auto text-left bg-gray-50 p-6 rounded-2xl border border-gray-200 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent whitespace-pre-wrap">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">
              📝 Podcast Script / Notes
            </h3>
            {scriptLoading ? "Loading script..." : scriptContent}
          </div>
        </div>
      </div>
    </div>
  );
}
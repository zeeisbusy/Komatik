"use client";

import { useState } from "react";

interface ConfessionFormProps {
  onSubmit?: (content: string, spotifyUrl: string, name: string) => void;
}

export default function ConfessionForm({ onSubmit }: ConfessionFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [confession, setConfession] = useState("");
  const [spotifyUrl, setSpotifyUrl] = useState("");
  const [name, setName] = useState("");

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (confession.trim()) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(confession.trim(), spotifyUrl.trim(), name.trim() || "Anonymous");
    setConfession("");
    setSpotifyUrl("");
    setName("");
    setStep(1);
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg shadow-xl border border-gray-700">
      <h2 className="text-2xl font-bold text-white mb-4 text-center">Share Your Confession</h2>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <div className={`w-2.5 h-2.5 rounded-full transition-all ${step === 1 ? "bg-blue-500 scale-125" : "bg-gray-500"}`} />
        <div className={`w-2.5 h-2.5 rounded-full transition-all ${step === 2 ? "bg-blue-500 scale-125" : "bg-gray-500"}`} />
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <form onSubmit={handleNext}>
          {/* Spotify Link Input */}
          <div className="mb-3">
            <div className="flex items-center gap-2 mb-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#1DB954">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
              <span className="text-gray-400 text-xs font-medium">Attach a song (optional)</span>
            </div>
            <input
              type="text"
              placeholder="Paste Spotify song link..."
              value={spotifyUrl}
              onChange={(e) => setSpotifyUrl(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
            />
          </div>

          {/* Confession Textarea */}
          <textarea
            className="w-full p-3 mb-4 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={5}
            placeholder="Type your anonymous confession here..."
            value={confession}
            onChange={(e) => setConfession(e.target.value)}
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md transition duration-200 shadow-md"
          >
            Next →
          </button>
        </form>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="text-gray-400 text-xs font-medium block mb-1">send this message anonymously</label>
            <input
              type="text"
              placeholder="To someone"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md transition duration-200 shadow-md mb-3"
          >
            Confess Anonymously
          </button>

          <button
            type="button"
            onClick={() => setStep(1)}
            className="w-full py-2 text-gray-400 hover:text-white text-sm transition duration-200"
          >
            ← Back
          </button>
        </form>
      )}
    </div>
  );
}
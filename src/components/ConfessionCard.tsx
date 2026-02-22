"use client";

import React, { useState, useEffect } from "react";

interface ConfessionCardProps {
  content: string;
  timestamp: string;
  index: number;
  spotifyUrl?: string;
  name?: string;
}

const bgColors = [
  { bg: "#F9F871", text: "#000000" },
  { bg: "#A8D8EA", text: "#000000" },
  { bg: "#1A1A2E", text: "#FFFFFF" },
  { bg: "#2563EB", text: "#FFFFFF" },
  { bg: "#F4A261", text: "#000000" },
  { bg: "#E9C46A", text: "#000000" },
  { bg: "#6D6875", text: "#FFFFFF" },
  { bg: "#E76F51", text: "#FFFFFF" },
  { bg: "#2A9D8F", text: "#FFFFFF" },
  { bg: "#FFFFFF", text: "#000000" },
];

interface TrackInfo {
  title: string;
  artist: string;
  albumArt: string;
}

function extractSpotifyId(url: string): string | null {
  try {
    const match = url.match(/track[/:]([a-zA-Z0-9]+)/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export default function ConfessionCard({ content, index, spotifyUrl, name }: ConfessionCardProps) {
  const { bg, text } = bgColors[index % bgColors.length];
  const [flipped, setFlipped] = useState(false);
  const [trackInfo, setTrackInfo] = useState<TrackInfo | null>(null);

  const trackId = spotifyUrl ? extractSpotifyId(spotifyUrl) : null;
  const hasMusic = !!trackId;

  useEffect(() => {
    if (!spotifyUrl) return;
    fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(spotifyUrl)}`)
      .then(r => r.json())
      .then(data => {
        setTrackInfo({
          title: data.title?.split(" - ")[0] || "Unknown",
          artist: data.title?.split(" - ")[1] || data.provider_name,
          albumArt: data.thumbnail_url,
        });
      })
      .catch(() => {});
  }, [spotifyUrl]);

  return (
    <div style={{ width: "100%", maxWidth: "220px", aspectRatio: "3/4", perspective: "1000px" }}>
      <div
        style={{
          position: "relative", width: "100%", height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* ── FRONT ── */}
        <div
          style={{
            position: "absolute", width: "100%", height: "100%",
            backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
            display: "flex", flexDirection: "column",
            border: "2px solid #000", boxShadow: "3px 3px 0px #000",
            overflow: "hidden", backgroundColor: bg, color: text,
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          }}
        >
          <div style={{ flexGrow: 1, padding: "16px 14px 10px", overflow: "hidden" }}>
            <p style={{ margin: 0, fontSize: "clamp(15px, 4vw, 20px)", fontWeight: 700, lineHeight: 1.25, letterSpacing: "-0.02em", wordBreak: "break-word" }}>
              {content}
            </p>
          </div>
          <div style={{ padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: "10px", fontWeight: 600, opacity: 0.55 }}>— {name || "Anonymous"}</span>
            {hasMusic && (
              <button
                onClick={() => setFlipped(true)}
                style={{
                  display: "flex", alignItems: "center", gap: "5px",
                  background: "rgba(0,0,0,0.12)", border: "none", borderRadius: "20px",
                  padding: "4px 9px", cursor: "pointer", color: "inherit",
                  fontSize: "10px", fontWeight: 700,
                }}
              >
                <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                song
              </button>
            )}
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          onClick={() => setFlipped(false)}
          style={{
            position: "absolute", width: "100%", height: "100%",
            backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            display: "flex", flexDirection: "column",
            border: "2px solid #000", boxShadow: "3px 3px 0px #000",
            backgroundColor: "#1a1a1a", overflow: "hidden",
            boxSizing: "border-box", cursor: "pointer",
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          }}
        >
          {/* Album art */}
          <div style={{ width: "100%", aspectRatio: "1/1", flexShrink: 0, overflow: "hidden" }}>
            {trackInfo?.albumArt ? (
              <img src={trackInfo.albumArt} alt="album art" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            ) : (
              <div style={{ width: "100%", height: "100%", backgroundColor: "#333", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="#555">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            )}
          </div>

          {/* Track info row: title+artist on left, Spotify logo on right */}
          <div style={{ flexGrow: 1, display: "flex", alignItems: "center", padding: "0 12px", gap: "8px" }}>
            {/* Title + artist */}
            <div style={{ flexGrow: 1, overflow: "hidden" }}>
              <p style={{ margin: 0, color: "#fff", fontWeight: 700, fontSize: "13px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {trackInfo?.title || "Loading..."}
              </p>
              <p style={{ margin: "2px 0 0", color: "#aaa", fontSize: "11px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {trackInfo?.artist || ""}
              </p>
            </div>

            {/* Spotify logo — sejajar kanan judul */}
            <a
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{ flexShrink: 0, textDecoration: "none" }}
            >
              <svg width="30" height="30" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="12" fill="black"/>
                <path d="M17.9 10.9C14.7 9 9.35 8.8 6.3 9.75c-.5.15-1-.15-1.15-.6-.15-.5.15-1 .6-1.15 3.55-1.05 9.4-.85 13.1 1.35.45.25.6.85.35 1.3-.25.35-.85.5-1.3.25zm-.1 2.8c-.25.35-.7.5-1.05.25-2.7-1.65-6.8-2.15-9.95-1.15-.4.1-.85-.1-.95-.5-.1-.4.1-.85.5-.95 3.65-1.1 8.15-.55 11.25 1.35.3.15.45.65.2 1zm-1.2 2.75c-.2.3-.55.4-.85.2-2.35-1.45-5.3-1.75-8.8-.95-.3.1-.65-.1-.75-.45-.1-.3.1-.65.45-.75 3.8-.85 7.1-.5 9.7 1.1.35.15.4.55.25.85z" fill="white"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
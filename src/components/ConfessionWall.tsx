"use client";

import { useState } from "react";
import ConfessionForm from "@/components/ConfessionForm";
import ConfessionCard from "@/components/ConfessionCard";
import FadeInOut from "@/components/FadeInOut";

interface Confession {
  id: string;
  content: string;
  timestamp: string;
  spotifyUrl: string;
  name: string;
}

const initialConfessions: Confession[] = [
  { id: "1", content: "Sometimes I pretend to understand complex technical jargon.", timestamp: "2026-02-17T10:00:00Z", spotifyUrl: "", name: "Anonymous" },
  { id: "2", content: "I secretly enjoy burnt toast more than perfectly golden toast.", timestamp: "2026-02-17T09:30:00Z", spotifyUrl: "", name: "Anonymous" },
  { id: "3", content: "I've never actually finished a full tube of toothpaste before losing it.", timestamp: "2026-02-17T08:45:00Z", spotifyUrl: "", name: "Anonymous" },
  { id: "4", content: "I talk to my plants and genuinely believe they respond.", timestamp: "2026-02-17T07:00:00Z", spotifyUrl: "", name: "Anonymous" },
  { id: "5", content: "I still use a flip phone for 'digital detox' reasons, but mostly because I'm nostalgic.", timestamp: "2026-02-17T06:15:00Z", spotifyUrl: "", name: "Anonymous" },
  { id: "6", content: "I've been practicing my evil laugh in the mirror for weeks.", timestamp: "2026-02-17T05:00:00Z", spotifyUrl: "", name: "Anonymous" },
  { id: "7", content: "I once tried to pay for groceries with Monopoly money.", timestamp: "2026-02-17T04:30:00Z", spotifyUrl: "", name: "Anonymous" },
  { id: "8", content: "My pet rock is my best listener.", timestamp: "2026-02-17T03:00:00Z", spotifyUrl: "", name: "Anonymous" },
];

export default function ConfessionWall() {
  const [confessions, setConfessions] = useState<Confession[]>(initialConfessions);
  const [newIds, setNewIds] = useState<Set<string>>(new Set());

  const handleNewConfession = (content: string, spotifyUrl: string, name: string) => {
    const id = Date.now().toString();
    const newConfession: Confession = {
      id,
      content,
      timestamp: new Date().toISOString(),
      spotifyUrl,
      name: name || "Anonymous",
    };

    setNewIds((prev) => new Set(prev).add(id));
    setConfessions((prev) => [newConfession, ...prev]);

    setTimeout(() => {
      setNewIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 600);
  };

  return (
    <>
      <style>{`
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.75) translateY(-16px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .card-static { opacity: 1; }
        .card-new    { animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
      `}</style>

      <main className="flex min-h-screen flex-col items-center p-4 md:p-8 lg:p-12">
        <FadeInOut>
          <div className="w-full max-w-2xl mx-auto text-center mb-16">
            <h1 className="font-exo2 text-5xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
              Anonymous Confession Wall
            </h1>
            <p className="text-gray-300 text-lg">Share your deepest secrets, anonymously and colorfully.</p>
          </div>
        </FadeInOut>

        <FadeInOut delay={100}>
          <div className="w-full max-w-xl mb-16">
            <ConfessionForm onSubmit={handleNewConfession} />
          </div>
        </FadeInOut>

        <FadeInOut delay={150}>
          <div className="w-full max-w-screen-xl mx-auto mb-16">
            <hr className="border-t-2 border-transparent bg-gradient-to-r from-transparent via-purple-500 to-transparent h-0.5" />
          </div>
        </FadeInOut>

        <div className="w-full max-w-screen-xl mx-auto">
          <FadeInOut delay={200}>
            <h2 className="font-exo2 text-4xl font-bold text-white mb-8">Recent Confessions</h2>
          </FadeInOut>

          {confessions.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {confessions.map((confession, index) => (
                <div
                  key={confession.id}
                  className={newIds.has(confession.id) ? "card-new" : "card-static"}
                >
                  <ConfessionCard
                    content={confession.content}
                    timestamp={confession.timestamp}
                    index={index}
                    spotifyUrl={confession.spotifyUrl}
                    name={confession.name}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center">No confessions yet. Be the first to share!</p>
          )}
        </div>
      </main>
    </>
  );
}
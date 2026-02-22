"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import ConfessionCard from "@/components/ConfessionCard";
import ConfessionForm from "@/components/ConfessionForm";
import FadeInOut from "@/components/FadeInOut";

interface Confession {
  id: string;
  content: string;
  name: string;
  spotify_url: string;
  created_at: string;
}

export default function Home() {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [loading, setLoading] = useState(true);
  const [newIds, setNewIds] = useState<Set<string>>(new Set());

  const fetchConfessions = async () => {
    const { data, error } = await supabase
      .from("confessions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) console.error("Error fetching:", error);
    else setConfessions(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchConfessions();

    const channel = supabase
      .channel("confessions")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "confessions" }, (payload) => {
        const newItem = payload.new as Confession;
        setNewIds((prev) => new Set(prev).add(newItem.id));
        setConfessions((prev) => [newItem, ...prev]);
        setTimeout(() => {
          setNewIds((prev) => {
            const next = new Set(prev);
            next.delete(newItem.id);
            return next;
          });
        }, 800);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const handleNewConfession = async (content: string, spotifyUrl: string, name: string) => {
    const { error } = await supabase.from("confessions").insert([{
      content,
      name: name || "Anonymous",
      spotify_url: spotifyUrl,
    }]);
    if (error) console.error("Error inserting:", error);
  };

  return (
    <>
      <style>{`
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.8) translateY(-20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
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

          {loading ? (
            <p className="text-gray-400 text-center">Loading confessions...</p>
          ) : confessions.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {confessions.map((confession, index) => (
                newIds.has(confession.id) ? (
                  <div key={confession.id} style={{ animation: "popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards" }}>
                    <ConfessionCard
                      content={confession.content}
                      timestamp={confession.created_at}
                      index={index}
                      spotifyUrl={confession.spotify_url}
                      name={confession.name}
                    />
                  </div>
                ) : (
                  <FadeInOut key={confession.id} delay={index < 8 ? index * 60 : 0}>
                    <ConfessionCard
                      content={confession.content}
                      timestamp={confession.created_at}
                      index={index}
                      spotifyUrl={confession.spotify_url}
                      name={confession.name}
                    />
                  </FadeInOut>
                )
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
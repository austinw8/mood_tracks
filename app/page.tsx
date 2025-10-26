"use client";

import { useState } from "react";
import { Music, Github, Sparkles, TrendingUp } from "lucide-react";
import ArtistSearch from "@/components/ArtistSearch";
import ArtistAnalysis from "@/components/ArtistAnalysis";
import { SpotifyArtist } from "@/types/spotify";

export default function Home() {
  const [selectedArtist, setSelectedArtist] = useState<SpotifyArtist | null>(
    null
  );

  return (
    <div className="min-h-screen flex flex-col justify-center items-center animated-gradient">
      {/* Header */}
      <header className="glass-dark border-b border-white/10 sticky top-0 z-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="relative">
                <Music className="w-8 h-8 text-cyan-400 mr-3" />
                <div className="absolute inset-0 w-8 h-8 bg-cyan-400/20 rounded-full blur-lg"></div>
              </div>
              <h1 className="text-2xl font-bold gradient-text">MoodTracks</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-4 py-2 text-white/80 hover:text-white transition-all duration-300 hover:bg-white/10 rounded-lg"
              >
                <Github className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="grow flex flex-col justify-center items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedArtist ? (
          <ArtistAnalysis
            artist={selectedArtist}
            onBack={() => setSelectedArtist(null)}
          />
        ) : (
          <div className="text-center">
            {/* Hero Section */}
            <div className="mb-12">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Discover Your Artist's
                <span className="block gradient-text">Musical Journey</span>
              </h2>

              <p className="text-xl text-white/70 max-w-4xl mx-auto mb-8 leading-relaxed">
                Explore how your favorite artists' musical mood, energy, and
                style have evolved over time.
              </p>
            </div>

            <ArtistSearch onArtistSelect={setSelectedArtist} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="glass-dark border-t border-white/10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Music className="w-6 h-6 text-cyan-400 mr-2" />
              <span className="text-white/60">
                MoodTracks © 2024 - Discover Music Evolution
              </span>
            </div>
            <div className="text-white/40 text-sm">
              Built with Next.js, TypeScript & Spotify API
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

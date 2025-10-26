"use client";

import { useState } from "react";
import { Music, Github } from "lucide-react";
import ArtistSearch from "@/components/ArtistSearch";
import ArtistAnalysis from "@/components/ArtistAnalysis";
import { SpotifyArtist } from "@/types/spotify";

export default function Home() {
  const [selectedArtist, setSelectedArtist] = useState<SpotifyArtist | null>(
    null
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Music className="w-8 h-8 text-sky-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                MoodTracks
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedArtist ? (
          <ArtistAnalysis
            artist={selectedArtist}
            onBack={() => setSelectedArtist(null)}
          />
        ) : (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                View an Artist
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Search for any artist to explore how their musical mood and
                style have evolved over time
              </p>
            </div>

            <ArtistSearch onArtistSelect={setSelectedArtist} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Music className="w-6 h-6 text-sky-600 mr-2" />
              <span className="text-gray-600 dark:text-gray-400">
                MoodTracks - Powered by Spotify Web API
              </span>
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              <Github className="w-5 h-5 mr-2" />
              View Code on GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

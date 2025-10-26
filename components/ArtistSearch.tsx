"use client";

import { useState, useEffect } from "react";
import { Search, Users, Star, Disc3 } from "lucide-react";
import { SpotifyArtist } from "@/types/spotify";

interface ArtistSearchProps {
  onArtistSelect: (artist: SpotifyArtist) => void;
}

export default function ArtistSearch({ onArtistSelect }: ArtistSearchProps) {
  const [query, setQuery] = useState("");
  const [artists, setArtists] = useState<SpotifyArtist[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchArtists = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setArtists([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/spotify/search?q=${encodeURIComponent(searchQuery)}`
      );

      if (!response.ok) {
        throw new Error("Failed to search artists");
      }

      const data = await response.json();
      const allArtists = data.artists?.items || [];

      // handle diacritics (accents)
      const normalize = (str: string) =>
        str
          .normalize("NFD")
          .replace(/\p{Diacritic}/gu, "")
          .toLowerCase();

      // Case-insensitive exact match on name
      const filteredArtists = allArtists.filter((artist: SpotifyArtist) =>
        normalize(artist.name).includes(normalize(searchQuery))
      );

      // Sort by followers descending
      const sortedArtists = filteredArtists.sort(
        (a: SpotifyArtist, b: SpotifyArtist) =>
          b.followers.total - a.followers.total
      );

      setArtists(sortedArtists);
    } catch (error) {
      console.error("Search error:", error);
      setError("Failed to search artists. Please try again.");
      setArtists([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    searchArtists(value);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative glass-dark rounded-2xl p-1">
            <div className="flex items-center">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-cyan-400 w-6 h-6 z-10" />
              <input
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder="Search for any artist..."
                className="w-full pl-16 pr-6 py-4 bg-transparent text-white placeholder-white/50 focus:outline-none text-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="relative inline-block">
            <div className="w-16 h-16 border-4 border-white/20 border-t-cyan-400 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-purple-400 rounded-full animate-spin animation-delay-150"></div>
          </div>
          <p className="mt-4 text-white/70 text-lg">
            Searching the universe of music...
          </p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-8">
          <div className="glass-dark rounded-2xl p-6 max-w-md mx-auto">
            <p className="text-red-400 text-lg">{error}</p>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {artists.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.map((artist) => (
            <div
              key={artist.id}
              className="group cursor-pointer"
              onClick={() => onArtistSelect(artist)}
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl blur opacity-0 group-hover:opacity-30 transition-all duration-500 group-hover:scale-110"></div>

                {/* Card */}
                <div className="relative glass-dark rounded-3xl p-6 transform transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2">
                  <div className="flex flex-col items-center text-center">
                    {/* Artist Image */}
                    <div className="relative mb-4">
                      {artist.images[0] ? (
                        <img
                          src={artist.images[0].url}
                          alt={artist.name}
                          className="w-24 h-24 rounded-full object-cover border-4 border-white/20 group-hover:border-cyan-400/50 transition-all duration-300"
                        />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center border-4 border-white/20">
                          <Disc3 className="w-12 h-12 text-white" />
                        </div>
                      )}
                      <div className="absolute inset-0 w-24 h-24 bg-cyan-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>

                    {/* Artist Name */}
                    <h3 className="font-bold text-xl mb-3 text-white group-hover:text-cyan-300 transition-colors">
                      {artist.name}
                    </h3>

                    {/* Stats */}
                    <div className="flex items-center space-x-4 mb-4 text-sm">
                      <div className="flex items-center text-white/60">
                        <Users className="w-4 h-4 mr-1" />
                        {artist.followers.total.toLocaleString()}
                      </div>
                      <div className="flex items-center text-white/60">
                        <Star className="w-4 h-4 mr-1" />
                        {artist.popularity}%
                      </div>
                    </div>

                    {/* Genres */}
                    {artist.genres.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4 justify-center">
                        {artist.genres.slice(0, 3).map((genre) => (
                          <span
                            key={genre}
                            className="px-3 py-1 text-xs bg-gradient-to-r from-indigo-500/30 to-purple-500/30 text-white/80 rounded-full border border-white/20"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Button */}
                    <button className="w-full py-3 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 transform group-hover:scale-105 shadow-lg hover:shadow-xl">
                      Analyze Journey
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {query && !loading && artists.length === 0 && !error && (
        <div className="text-center py-12">
          <div className="glass-dark rounded-3xl p-8 max-w-md mx-auto">
            <Disc3 className="w-16 h-16 text-white/40 mx-auto mb-4" />
            <p className="text-white/70 text-lg mb-2">No artists found</p>
            <p className="text-white/50">
              Try searching for "{query}" with different spelling
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

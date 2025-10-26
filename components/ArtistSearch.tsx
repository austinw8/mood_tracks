"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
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
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Search for an artist..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          />
        </div>
      </div>

      {loading && (
        <div className="text-center py-4">
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-green-500"></div>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Searching...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-4">
          <p className="text-red-500">{error}</p>
        </div>
      )}

      {artists.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {artists.map((artist) => (
            <div
              key={artist.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer p-4"
              onClick={() => onArtistSelect(artist)}
            >
              <div className="flex flex-col items-center text-center">
                {artist.images[0] && (
                  <img
                    src={artist.images[0].url}
                    alt={artist.name}
                    className="w-24 h-24 rounded-full object-cover mb-3"
                  />
                )}
                <h3 className="font-semibold text-lg mb-2 dark:text-white">
                  {artist.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {artist.followers.total.toLocaleString()} followers
                </p>
                {artist.genres.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {artist.genres.slice(0, 3).map((genre) => (
                      <span
                        key={genre}
                        className="px-2 py-1 text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                )}
                <button className="w-full py-2 px-4 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">
                  View Artist
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {query && !loading && artists.length === 0 && !error && (
        <div className="text-center py-8">
          <p className="text-gray-600 dark:text-gray-400">
            No artists found for "{query}"
          </p>
        </div>
      )}
    </div>
  );
}

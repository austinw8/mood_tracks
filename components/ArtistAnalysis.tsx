"use client";

import { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronRight,
  Play,
  BarChart3,
  ArrowLeft,
  Calendar,
  Disc,
  Clock,
  Users,
} from "lucide-react";
import {
  SpotifyArtist,
  SpotifyAlbum,
  SpotifyTrack,
  SpotifyAudioFeatures,
} from "@/types/spotify";

interface ArtistAnalysisProps {
  artist: SpotifyArtist;
  onBack: () => void;
}

export default function ArtistAnalysis({
  artist,
  onBack,
}: ArtistAnalysisProps) {
  const [albums, setAlbums] = useState<SpotifyAlbum[]>([]);
  const [expandedAlbums, setExpandedAlbums] = useState<Set<string>>(new Set());
  const [albumTracks, setAlbumTracks] = useState<
    Record<string, SpotifyTrack[]>
  >({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<SpotifyTrack | null>(null);
  const [showVisualization, setShowVisualization] = useState(false);
  const [audioFeatures, setAudioFeatures] = useState<SpotifyAudioFeatures[]>(
    []
  );

  useEffect(() => {
    fetchAlbums();
  }, [artist.id]);

  const fetchAlbums = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/spotify/artists/${artist.id}/albums`);

      if (!response.ok) {
        throw new Error("Failed to fetch albums");
      }

      const data = await response.json();
      // Sort albums by release date (newest first)
      const sortedAlbums = data.items.sort(
        (a: SpotifyAlbum, b: SpotifyAlbum) =>
          new Date(b.release_date).getTime() -
          new Date(a.release_date).getTime()
      );
      setAlbums(sortedAlbums);
    } catch (error) {
      console.error("Fetch albums error:", error);
      setError("Failed to load albums");
    } finally {
      setLoading(false);
    }
  };

  const toggleAlbum = async (albumId: string) => {
    const newExpanded = new Set(expandedAlbums);

    if (expandedAlbums.has(albumId)) {
      newExpanded.delete(albumId);
    } else {
      newExpanded.add(albumId);

      // Fetch tracks if not already loaded
      if (!albumTracks[albumId]) {
        try {
          const response = await fetch(`/api/spotify/albums/${albumId}/tracks`);
          if (response.ok) {
            const data = await response.json();
            setAlbumTracks((prev) => ({
              ...prev,
              [albumId]: data.items.map((item: any) => ({
                ...item,
                album: albums.find((album) => album.id === albumId),
              })),
            }));
          }
        } catch (error) {
          console.error("Failed to fetch tracks:", error);
        }
      }
    }

    setExpandedAlbums(newExpanded);
  };

  if (loading && albums.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="relative inline-block">
          <div className="w-20 h-20 border-4 border-white/20 border-t-cyan-400 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-purple-400 rounded-full animate-spin animation-delay-150"></div>
        </div>
        <p className="mt-6 text-white/70 text-xl">Loading musical journey...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <div className="glass-dark rounded-3xl p-8 max-w-md mx-auto">
          <p className="text-red-400 text-lg mb-4">{error}</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white rounded-xl transition-all duration-300"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center px-4 py-2 text-white/70 hover:text-white transition-all duration-300 hover:bg-white/10 rounded-xl"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Search
        </button>
      </div>

      {/* Artist Header */}
      <div className="glass-dark rounded-3xl p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start">
          <div className="relative mb-6 md:mb-0 md:mr-8 flex-shrink-0">
            {artist.images[0] && (
              <img
                src={artist.images[0].url}
                alt={artist.name}
                className="w-40 h-40 rounded-3xl object-cover border-4 border-white/20"
              />
            )}
            <div className="absolute inset-0 w-40 h-40 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-3xl blur-xl"></div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              {artist.name}
            </h1>

            <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-6">
              <div className="flex items-center text-white/70">
                <Users className="w-5 h-5 mr-2 text-cyan-400" />
                {artist.followers.total.toLocaleString()} followers
              </div>
              <div className="flex items-center text-white/70">
                <Disc className="w-5 h-5 mr-2 text-purple-400" />
                {albums.length} releases
              </div>
            </div>

            {artist.genres.length > 0 && (
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {artist.genres.slice(0, 5).map((genre) => (
                  <span
                    key={genre}
                    className="px-4 py-2 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 text-white/90 rounded-full border border-white/20 text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Albums Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Discography</h2>
          <div className="flex items-center space-x-2 text-white/60">
            <Calendar className="w-5 h-5" />
            <span>Newest to Oldest</span>
          </div>
        </div>

        {albums.map((album) => (
          <div
            key={album.id}
            className="glass-dark rounded-2xl overflow-hidden"
          >
            <button
              onClick={() => toggleAlbum(album.id)}
              className="w-full p-6 flex items-center hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="relative mr-6 flex-shrink-0">
                {album.images[0] && (
                  <img
                    src={album.images[0].url}
                    alt={album.name}
                    className="w-20 h-20 rounded-xl object-cover border-2 border-white/20 group-hover:border-cyan-400/50 transition-all duration-300"
                  />
                )}
                <div className="absolute inset-0 w-20 h-20 bg-gradient-to-br from-cyan-400/10 to-purple-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="flex-1 text-left">
                <h3 className="font-bold text-xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {album.name}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-white/60">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(album.release_date).getFullYear()}
                  </div>
                  <div className="flex items-center">
                    <Disc className="w-4 h-4 mr-1" />
                    {album.total_tracks} tracks
                  </div>
                  <span className="px-2 py-1 bg-white/10 rounded-full text-xs">
                    {album.album_type}
                  </span>
                </div>
              </div>

              <div className="ml-4">
                {expandedAlbums.has(album.id) ? (
                  <ChevronDown className="w-6 h-6 text-white/40 group-hover:text-cyan-400 transition-colors" />
                ) : (
                  <ChevronRight className="w-6 h-6 text-white/40 group-hover:text-cyan-400 transition-colors" />
                )}
              </div>
            </button>

            {expandedAlbums.has(album.id) && albumTracks[album.id] && (
              <div className="border-t border-white/10 bg-black/20">
                {albumTracks[album.id].map((track, index) => (
                  <div
                    key={track.id}
                    className="flex items-center p-4 hover:bg-white/5 transition-all duration-200 group border-b border-white/5 last:border-b-0"
                  >
                    <span className="w-8 text-center text-white/40 text-sm font-medium">
                      {track.track_number}
                    </span>

                    <div className="flex-1 ml-4">
                      <p className="font-medium text-white group-hover:text-cyan-300 transition-colors">
                        {track.name}
                      </p>
                      <div className="flex items-center mt-1 text-sm text-white/50">
                        <Clock className="w-3 h-3 mr-1" />
                        {Math.floor(track.duration_ms / 60000)}:
                        {String(
                          Math.floor((track.duration_ms % 60000) / 1000)
                        ).padStart(2, "0")}
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      {track.preview_url && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTrack(track);
                          }}
                          className="p-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10 rounded-lg transition-all duration-200"
                        >
                          <Play className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Play, BarChart3, ArrowLeft } from 'lucide-react';
import { SpotifyArtist, SpotifyAlbum, SpotifyTrack, SpotifyAudioFeatures } from '@/types/spotify';

interface ArtistAnalysisProps {
  artist: SpotifyArtist;
  onBack: () => void;
}

export default function ArtistAnalysis({ artist, onBack }: ArtistAnalysisProps) {
  const [albums, setAlbums] = useState<SpotifyAlbum[]>([]);
  const [expandedAlbums, setExpandedAlbums] = useState<Set<string>>(new Set());
  const [albumTracks, setAlbumTracks] = useState<Record<string, SpotifyTrack[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<SpotifyTrack | null>(null);
  const [showVisualization, setShowVisualization] = useState(false);
  const [audioFeatures, setAudioFeatures] = useState<SpotifyAudioFeatures[]>([]);

  useEffect(() => {
    fetchAlbums();
  }, [artist.id]);

  const fetchAlbums = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/spotify/artists/${artist.id}/albums`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch albums');
      }

      const data = await response.json();
      // Sort albums by release date (newest first)
      const sortedAlbums = data.items.sort((a: SpotifyAlbum, b: SpotifyAlbum) => 
        new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
      );
      setAlbums(sortedAlbums);
    } catch (error) {
      console.error('Fetch albums error:', error);
      setError('Failed to load albums');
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
            setAlbumTracks(prev => ({
              ...prev,
              [albumId]: data.items.map((item: any) => ({
                ...item,
                album: albums.find(album => album.id === albumId)
              }))
            }));
          }
        } catch (error) {
          console.error('Failed to fetch tracks:', error);
        }
      }
    }
    
    setExpandedAlbums(newExpanded);
  };

  if (loading && albums.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading discography...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">{error}</p>
        <button
          onClick={onBack}
          className="mt-4 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Search
        </button>
      </div>

      <div className="flex items-center mb-8">
        {artist.images[0] && (
          <img
            src={artist.images[0].url}
            alt={artist.name}
            className="w-32 h-32 rounded-full object-cover mr-6"
          />
        )}
        <div>
          <h1 className="text-4xl font-bold mb-2 dark:text-white">{artist.name}</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {artist.followers.total.toLocaleString()} followers
          </p>
        </div>
      </div>

      {/* Albums List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold mb-4 dark:text-white">Discography</h2>
        {albums.map((album) => (
          <div key={album.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <button
              onClick={() => toggleAlbum(album.id)}
              className="w-full p-4 flex items-center hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              {album.images[0] && (
                <img
                  src={album.images[0].url}
                  alt={album.name}
                  className="w-16 h-16 rounded object-cover mr-4"
                />
              )}
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-lg dark:text-white">{album.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {new Date(album.release_date).getFullYear()} • {album.total_tracks} tracks
                </p>
              </div>
              {expandedAlbums.has(album.id) ? (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronRight className="w-5 h-5 text-gray-400" />
              )}
            </button>

            {expandedAlbums.has(album.id) && albumTracks[album.id] && (
              <div className="border-t border-gray-200 dark:border-gray-700">
                {albumTracks[album.id].map((track, index) => (
                  <div
                    key={track.id}
                    className="flex items-center p-3 hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                  >
                    <span className="w-8 text-center text-gray-500 text-sm">
                      {track.track_number}
                    </span>
                    <div className="flex-1 ml-3">
                      <p className="font-medium dark:text-white">{track.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {Math.floor(track.duration_ms / 60000)}:
                        {String(Math.floor((track.duration_ms % 60000) / 1000)).padStart(2, '0')}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {track.preview_url && (
                        <button
                          onClick={() => setSelectedTrack(track)}
                          className="p-2 text-green-500 hover:text-green-600 transition-colors"
                        >
                          <Play className="w-4 h-4" />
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
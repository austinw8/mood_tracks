import { NextRequest, NextResponse } from 'next/server';
import { spotifyFetch } from '@/lib/spotify_access';

const SPOTIFY_BASE_URL = 'https://api.spotify.com/v1';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const ids = searchParams.get('ids');
    
    if (!ids) {
      return NextResponse.json({ error: 'Track IDs are required' }, { status: 400 });
    }

    // Split IDs and ensure we don't exceed Spotify's limit of 100 tracks per request
    const trackIds = ids.split(',').filter(id => id.trim()).slice(0, 100);
    
    if (trackIds.length === 0) {
      return NextResponse.json({ error: 'No valid track IDs provided' }, { status: 400 });
    }

    console.log(`Fetching audio features for ${trackIds.length} tracks`);

    const data = await spotifyFetch(
      `${SPOTIFY_BASE_URL}/audio-features?ids=${trackIds.join(',')}`
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error('Get audio features error:', error);
    return NextResponse.json(
      { error: 'Failed to get audio features', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
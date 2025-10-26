import { NextRequest, NextResponse } from 'next/server';
import { spotifyFetch } from '@/lib/spotify_access';

const SPOTIFY_BASE_URL = 'https://api.spotify.com/v1';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    
    if (!query) {
      return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
    }

    const data = await spotifyFetch(
      `${SPOTIFY_BASE_URL}/search?q=${encodeURIComponent(query)}&type=artist&limit=20`
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error('Search artists error:', error);
    return NextResponse.json(
      { error: 'Failed to search artists' },
      { status: 500 }
    );
  }
}
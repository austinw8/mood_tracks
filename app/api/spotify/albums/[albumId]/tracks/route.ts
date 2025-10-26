import { NextRequest, NextResponse } from 'next/server';
import { spotifyFetch } from '@/lib/spotify_access';

const SPOTIFY_BASE_URL = 'https://api.spotify.com/v1';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ albumId: string }> }
) {
  try {
    const { albumId } = await params;
    
    if (!albumId) {
      return NextResponse.json({ error: 'Album ID is required' }, { status: 400 });
    }

    const data = await spotifyFetch(
      `${SPOTIFY_BASE_URL}/albums/${albumId}/tracks?market=US&limit=50`
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error('Get album tracks error:', error);
    return NextResponse.json(
      { error: 'Failed to get album tracks' },
      { status: 500 }
    );
  }
}
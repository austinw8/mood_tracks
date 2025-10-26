import { NextRequest, NextResponse } from 'next/server';
import { spotifyFetch } from '@/lib/spotify_access';

const SPOTIFY_BASE_URL = 'https://api.spotify.com/v1';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ artistId: string }> }
) {
  try {
    const { artistId } = await params;
    
    if (!artistId) {
      return NextResponse.json({ error: 'Artist ID is required' }, { status: 400 });
    }

    const data = await spotifyFetch(
      `${SPOTIFY_BASE_URL}/artists/${artistId}/albums?include_groups=album,single&market=US&limit=50`
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error('Get artist albums error:', error);
    return NextResponse.json(
      { error: 'Failed to get artist albums' },
      { status: 500 }
    );
  }
}
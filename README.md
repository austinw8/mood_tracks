# 🎵 MoodTracks - Song Mood Analyzer

Discover how your favorite artist's sound and lyrical mood evolve over time using Spotify's Web API.

## ✨ Features

- **Artist Search**: Search for any artist on Spotify
- **Discography Analysis**: Browse albums and tracks chronologically
- **Mood Visualization**: Interactive charts showing energy, happiness, danceability, and more
- **Audio Previews**: Listen to 30-second track previews
- **Dark Mode Support**: Beautiful UI that adapts to your preference

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Spotify Developer Account

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd mood_tracks
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Spotify API

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new app (no redirect URIs needed for Client Credentials flow)
3. Copy your Client ID and Client Secret

### 4. Environment Variables

Copy the example environment file and fill in your credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
SPOTIFY_CLIENT_ID=your_spotify_client_id_here
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧩 Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js with Spotify OAuth
- **State Management**: React Query (TanStack Query)
- **Charts**: Recharts
- **Icons**: Lucide React

## 📱 How to Use

1. **Search**: Enter an artist name in the search bar
2. **Explore**: Click "Analyze" to view their discography
3. **Discover**: Expand albums to see tracks and play previews
4. **Visualize**: Click "Analyze All Tracks" to see mood evolution charts

## 🎯 MVP Features

- ✅ Artist search with Spotify integration
- ✅ Discography viewer with chronological albums
- ✅ Track listings with audio previews
- ✅ Mood visualization with interactive charts
- ✅ Song details modal with audio features
- ✅ Responsive design with dark mode

## 🔮 Future Enhancements

- Compare multiple artists side-by-side
- Lyrics sentiment analysis via Genius API
- Save favorite artists and playlists
- Export charts as images or PDFs
- Advanced filtering and search options

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in Vercel's dashboard
4. Update `NEXTAUTH_URL` to your production domain

### Docker

```bash
# Build the image
docker build -t moodtracks .

# Run the container
docker run -p 3000:3000 --env-file .env.local moodtracks
```

## 📄 License

This project is for educational purposes. Please respect Spotify's API terms of service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 🐛 Issues

If you encounter any issues, please check:
1. Your Spotify API credentials are correct
2. Redirect URI is properly configured
3. All environment variables are set

For more help, create an issue in the GitHub repository.

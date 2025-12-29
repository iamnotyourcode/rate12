# Rate12 - Personal Movie Rating App

A Tinder-like mobile application for rating movies by year. Built with React Native and Expo for cross-platform compatibility (iOS and Android).

## Features

- **Year Selection**: Choose any year from 1900 to present
- **Swipe Interface**: Swipe right to like, left to dislike movies
- **Movie Details**: View poster, description, genre, release date, and cast
- **Persistent Storage**: All ratings are saved locally and persist across app restarts
- **Rating History**: View all liked and disliked movies in separate tabs
- **Smart Filtering**: Movies you've already rated won't appear again

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Studio (for Android development)
- TMDB API Key (get one free at [themoviedb.org](https://www.themoviedb.org/settings/api))

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure TMDB API Key:**
   - Open `config/api.js`
   - Replace `'YOUR_API_KEY'` with your actual TMDB API key:
   ```javascript
   export const TMDB_API_KEY = 'your_actual_api_key_here';
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on your device:**
   - **iOS**: Press `i` in the terminal or scan QR code with Expo Go app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal (limited functionality)

## Project Structure

```
rate12/
├── App.js                 # Main app component with navigation
├── config/
│   └── api.js            # TMDB API configuration
├── services/
│   ├── tmdbService.js    # TMDB API integration
│   └── storageService.js # Local storage for ratings
├── screens/
│   ├── YearSelectionScreen.js  # Year selection screen
│   ├── MovieSwipeScreen.js     # Main swipe interface
│   └── MenuScreen.js           # Liked/disliked movies list
├── components/
│   ├── MovieCard.js            # Movie card component
│   └── SwipeableCardStack.js   # Swipe gesture handler
└── package.json
```

## How to Get TMDB API Key

1. Go to [themoviedb.org](https://www.themoviedb.org/)
2. Create a free account
3. Go to Settings → API
4. Request an API key (automatic approval for free accounts)
5. Copy your API key and paste it in `config/api.js`

## Usage

1. **Select a Year**: When you open the app, choose a year from the list or enter a custom year
2. **Rate Movies**: Swipe right to like, left to dislike
3. **View Ratings**: Tap the menu button (☰) to see your liked and disliked movies
4. **Change Year**: Go back to year selection to rate movies from a different year

## Future Enhancements

This is an MVP. Potential features for expansion:
- User accounts and cloud sync
- Social features (share ratings, see friends' ratings)
- Advanced filtering (by genre, rating, etc.)
- Movie recommendations based on preferences
- Watchlist functionality
- Detailed movie information pages
- Search functionality

## Troubleshooting

**Movies not loading?**
- Check your internet connection
- Verify your TMDB API key is correct in `config/api.js`
- Check the console for error messages

**App crashes on swipe?**
- Make sure all dependencies are installed: `npm install`
- Clear cache: `expo start -c`

**Can't see movies for a year?**
- Some years may have limited movie data in TMDB
- Try a more recent year (1980s onwards have better coverage)

## Sharing & Deployment

### Sharing with Friends (Easiest Method)

The easiest way to share your app with friends is using **Expo Go**:

1. **Start your development server:**
   ```bash
   npm start
   ```

2. **Share the QR code:**
   - Your friends need to install the **Expo Go** app on their phones:
     - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
     - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - Scan the QR code that appears in your terminal or browser
   - The app will load directly on their device!

3. **For remote sharing:**
   - Make sure your computer and your friend's phone are on the same WiFi network
   - Or use Expo's tunnel: Press `s` in the terminal and select "tunnel" (requires Expo account)

### Publishing to Expo (Shareable Link)

To create a shareable link that works without being on the same network:

1. **Install Expo CLI globally (if not already):**
   ```bash
   npm install -g expo-cli
   ```

2. **Login to Expo:**
   ```bash
   npx expo login
   ```

3. **Publish your app:**
   ```bash
   npx expo publish
   ```
   
   This creates a shareable link like: `exp://exp.host/@yourusername/rate12`

4. **Share the link:**
   - Friends can open this link in Expo Go app
   - Or use the web version if available

### GitHub Setup

1. **Initialize Git (if not already):**
   ```bash
   git init
   ```

2. **Create api.js from the example:**
   ```bash
   cp config/api.js.example config/api.js
   # Then add your API key to config/api.js
   ```

3. **Add all files:**
   ```bash
   git add .
   ```

4. **Make your first commit:**
   ```bash
   git commit -m "Initial commit: Rate12 movie rating app"
   ```

5. **Create a repository on GitHub:**
   - Go to [github.com](https://github.com) and create a new repository
   - Don't initialize with README (you already have one)

6. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/rate12.git
   git branch -M main
   git push -u origin main
   ```

**Important:** Make sure `config/api.js` is in `.gitignore` (it already is) so your API key doesn't get committed!

### For Contributors

If someone clones your repo:

1. Clone the repository
2. Run `npm install`
3. Copy `config/api.js.example` to `config/api.js`
4. Add their own TMDB API key to `config/api.js`
5. Run `npm start`

## License

MIT


# Quick Setup Guide for Sharing

## Before Pushing to GitHub

1. **Protect your API key:**
   - Your `config/api.js` file contains your API key
   - It's already in `.gitignore` so it won't be committed
   - Make sure it's not tracked: `git rm --cached config/api.js` (if it was already added)

2. **For others to use the app:**
   - They need to create their own `config/api.js` file
   - Copy from `config/api.js.example` and add their own API key

## Sharing Methods

### Method 1: Expo Go (Easiest - Recommended)

**For you:**
1. Run `npm start`
2. Share the QR code with friends

**For your friends:**
1. Install Expo Go app on their phone
2. Scan the QR code
3. App loads instantly!

**Limitation:** Friends need to be on the same WiFi network OR you use Expo tunnel (requires Expo account)

### Method 2: Expo Publish (Shareable Link)

**For you:**
1. Install Expo CLI: `npm install -g expo-cli`
2. Login: `npx expo login` (create free account if needed)
3. Publish: `npx expo publish`
4. Get shareable link like: `exp://exp.host/@yourusername/rate12`

**For your friends:**
1. Install Expo Go app
2. Open the link you shared
3. App loads!

**Advantage:** Works from anywhere, no WiFi needed

### Method 3: GitHub + Expo Go

1. Push code to GitHub
2. Friends clone the repo
3. They run `npm install`
4. They create `config/api.js` with their own API key
5. They run `npm start` and scan QR code

## Recommended: Expo Publish

This is the best option for sharing with friends because:
- ✅ One shareable link
- ✅ Works on any device
- ✅ No need for friends to set up development environment
- ✅ Updates automatically when you publish new versions


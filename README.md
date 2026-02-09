#  Spotify Web Player Clone

A fully functional **Spotify-inspired web music player** built using **pure HTML, CSS, and JavaScript**.  
This project demonstrates real-world frontend engineering concepts such as playlist indexing, media state management, responsive UI design, and production-safe static deployment — **without using any frameworks or backend**.

---

##  Live Demo
🔗 Live App: https://your-render-link.onrender.com  
🔗 GitHub Repository: [https://github.com/mihirgupta665/spotify-web-player](https://github.com/mihirgupta665/Spotify-Functional-Clone)

---

##  Features

### 🎶 Music Playback
- Play / Pause songs
- Next & Previous track navigation
- Automatic playback of the next song
- Edge case handling:
  - Last song → Next → First song
  - First song → Previous → Last song

### Playlist System
- Multiple playlists (albums)
- Each playlist contains multiple songs
- Playlist metadata:
  - Title
  - Description
  - Cover image

### Player Controls
- Seek bar with real-time progress
- Click-to-seek functionality
- Volume control with mute/unmute
- Live song duration display (mm:ss)

### Responsive Design
- Desktop-first UI
- Mobile-friendly layout
- Hamburger menu for smaller screens

---

## Architecture Overview

This project follows a **static but scalable architecture** inspired by real production systems.

### Folder-as-Database (Modernized)
Instead of reading folders at runtime (which browsers do not allow), the app uses:

- `albums.json` → Playlist & song index (runtime data)
- `info.json` → Playlist metadata (title & description)
- `cover.jpg` → Playlist artwork

### Build-Time vs Runtime Separation
- **Node.js script (`generateAlbums.js`)**
  - Scans the `songs/` directory locally
  - Generates `albums.json`
- **Browser (`script.js`)**
  - Reads only JSON data
  - Safe for static hosting platforms

This makes the project:
-  Deployable on Render / Netlify / GitHub Pages
-  Fast and secure
-  Easy to scale with new playlists

---

## Project Structure


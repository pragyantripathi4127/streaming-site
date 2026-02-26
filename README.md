# StreamFlix - Private Streaming App

A Netflix-style video streaming web app with **NO login, NO authentication, and NO paid services required**.

## Features

✅ **No Login Required** - Opens directly to home page  
✅ **Dark Netflix-style UI** - Modern, clean interface  
✅ **Movie Grid Layout** - Browse movies with thumbnails  
✅ **Built-in Video Player** - Play videos directly in the app  
✅ **Download Videos** - Download any video to your device  
✅ **Fullscreen Support** - Watch in fullscreen mode  
✅ **Fully Responsive** - Works on mobile, tablet, and desktop  
✅ **PWA Support** - Install as an app on any device  
✅ **No Backend Required** - Everything runs in your browser  
✅ **100% Free** - No paid dependencies or services  

## Quick Start

### Option 1: Local File Server (Recommended)

1. **Create a folder** for the app
2. **Download all files** from this repository
3. **Open terminal** in the folder
4. **Start a local server:**

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if installed)
npx http-server
```

5. **Open browser** to `http://localhost:8000`
6. **Add to home screen** (mobile/desktop)

### Option 2: GitHub Pages

1. Fork this repository
2. Enable GitHub Pages in settings
3. Your app is live at `https://yourusername.github.io/streamflix`
4. Add to home screen from the live URL

### Option 3: Netlify (Free)

1. Connect your GitHub repo to Netlify
2. Deploy automatically
3. Your app gets a live URL
4. Add to home screen

## Adding Your Movies

### Edit `data/movies.js`

Add your movies to the `MOVIES` array:

```javascript
window.MOVIES = [
    {
        title: "Your Movie Title",
        thumbnail: "https://example.com/poster.jpg",
        videoUrl: "https://example.com/video.mp4"
    }
];
```

### Where to Host Video Files

**Option 1: Free Video Hosting**
- **Bunny CDN** - Free tier, high speed
- **Archive.org** - Public domain videos
- **Internet Archive** - Bulk upload available

**Option 2: Your Own Server**
- Host videos on your personal server
- Use direct file URLs

**Option 3: Cloud Storage**
- **Google Drive** - Share publicly, get direct link
- **Dropbox** - Share publicly
- **OneDrive** - Share publicly

## Installation as PWA

### Android
1. Open the app in Chrome
2. Tap menu (⋮) → "Install app"
3. App appears on home screen

### iPhone
1. Open in Safari
2. Tap share (↗) → "Add to Home Screen"
3. App appears on home screen

### Windows
1. Click menu (⋮) → "Install this site as an app"
2. App appears in Start menu

### Mac
1. Click menu (⋮) → "Create shortcut"
2. Open as window - creates desktop app

## Customization

### Change App Name
Edit in `index.html` and `manifest.json`:
```html
<title>YourAppName</title>
```

### Change Color Scheme
Edit in `styles.css`:
```css
--primary-color: #E50914;      /* Red (Netflix style) */
--dark-bg: #0f0f0f;             /* Dark background */
```

### Change Logo
Replace the SVG logo in `index.html` header

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Escape` | Go back to home |
| `F` | Toggle fullscreen |
| `Space` | Play/pause video |

## Browser Compatibility

✅ Chrome/Edge (Windows, Mac, Android)  
✅ Safari (Mac, iPhone, iPad)  
✅ Firefox (All platforms)  
✅ Samsung Internet (Android)  

## Privacy

- **No data collection** - Everything stays on your device
- **No tracking** - No analytics or cookies
- **Completely private** - Only people with the link can access
- **No servers** - No backend to compromise privacy

## Troubleshooting

### Videos won't play
- Check video URL is accessible
- Ensure video format is MP4
- Check browser console for errors
- Try a different video URL

### Download not working
- Video must be on an accessible server
- Check CORS headers on your video server
- Try downloading to desktop instead of mobile
- Use Safari on iOS for better compatibility

### App won't install as PWA
- Use HTTPS URL (required for PWA)
- Check manifest.json is valid
- Clear browser cache
- Try different browser

### Videos buffer slowly
- Host videos on a CDN
- Use Bunny CDN or CloudFlare
- Compress video files
- Reduce video resolution

## Project Structure

```
streamflix/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── app.js              # JavaScript logic
├── manifest.json       # PWA configuration
├── data/
│   └── movies.js       # Movie database (edit this!)
└── README.md           # This file
```

## Technical Details

- **Framework:** Vanilla HTML/CSS/JavaScript
- **Storage:** Local JSON file
- **Database:** None (no backend)
- **Authentication:** None (local only)
- **Video Player:** Native HTML5
- **Download:** Blob API + Fetch API
- **PWA:** Service Worker + Web Manifest

## Performance

- **Bundle Size:** < 50KB
- **Load Time:** < 1 second
- **No Dependencies:** 0 npm packages
- **Offline Support:** Basic caching with Service Worker

## License

MIT License - Use freely

## Support

- Check browser console for errors (F12)
- Ensure video URLs are valid
- Verify manifest.json syntax
- Clear cache and reload
- Try in different browser

## Share Your Setup

Have a cool movie collection? Share:
- Your `movies.js` configuration
- Tips for video hosting
- Customization ideas
- Bug reports and features

---

**Built with ❤️ for private streaming**  
**No login. No ads. No fees. Just movies.**
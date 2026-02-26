// ============================================================================
// APP STATE
// ============================================================================

const appState = {
    currentMovie: null,
    isPlaying: false
};

// ============================================================================
// DOM ELEMENTS
// ============================================================================

const homePage = document.getElementById('home-page');
const playerPage = document.getElementById('player-page');
const moviesGrid = document.getElementById('movies-grid');
const videoPlayer = document.getElementById('video-player');
const playerTitle = document.getElementById('player-title');
const backBtn = document.getElementById('back-btn');
const downloadBtn = document.getElementById('download-btn');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const downloadStatus = document.getElementById('download-status');
const statusText = document.getElementById('status-text');
const progressBar = document.getElementById('progress-bar');
const progressFill = document.querySelector('.progress-fill');
const loadingSpinner = document.getElementById('loading-spinner');

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    registerServiceWorker();
    initializeApp();
});

function initializeApp() {
    renderMovies();
    setupEventListeners();
}

// ============================================================================
// SERVICE WORKER REGISTRATION (For PWA Support)
// ============================================================================

async function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        try {
            // Create a simple service worker if it doesn't exist
            const swCode = `
                self.addEventListener('install', event => {
                    event.waitUntil(caches.open('streamflix-v1').then(cache => {
                        return cache.addAll(['/']);
                    }).catch(() => {
                        // Offline support
                        self.skipWaiting();
                    }));
                });

                self.addEventListener('fetch', event => {
                    if (event.request.method === 'GET') {
                        event.respondWith(
                            caches.match(event.request).then(response => {
                                return response || fetch(event.request).then(fetchResponse => {
                                    return caches.open('streamflix-v1').then(cache => {
                                        cache.put(event.request, fetchResponse.clone());
                                        return fetchResponse;
                                    });
                                }).catch(() => {
                                    return new Response('Offline', { status: 503 });
                                });
                            })
                        );
                    }
                });
            `;
            
            const swBlob = new Blob([swCode], { type: 'application/javascript' });
            const swUrl = URL.createObjectURL(swBlob);
            
            await navigator.serviceWorker.register(swUrl).catch(() => {
                // Service worker registration failed, continue anyway
            });
        } catch (error) {
            console.log('Service Worker registration skipped:', error);
        }
    }
}

// ============================================================================
// RENDER MOVIES
// ============================================================================

function renderMovies() {
    moviesGrid.innerHTML = '';

    if (!window.MOVIES || window.MOVIES.length === 0) {
        moviesGrid.innerHTML = `
            <div style="grid-column: 1/-1; padding: 3rem 1rem; text-align: center; color: var(--text-secondary);">
                <p>No movies available. Edit movies.js to add content.</p>
            </div>
        `;
        return;
    }

    window.MOVIES.forEach((movie, index) => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.thumbnail}" alt="${movie.title}" class="movie-thumbnail">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
            </div>
        `;
        
        movieCard.addEventListener('click', () => openPlayer(index));
        movieCard.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                openPlayer(index);
            }
        });
        
        movieCard.setAttribute('role', 'button');
        movieCard.setAttribute('tabindex', '0');

        moviesGrid.appendChild(movieCard);
    });
}

// ============================================================================
// PLAYER FUNCTIONALITY
// ============================================================================

function openPlayer(movieIndex) {
    const movie = window.MOVIES[movieIndex];
    
    if (!movie) {
        showNotification('Movie not found', 'error');
        return;
    }

    appState.currentMovie = { ...movie, index: movieIndex };

    // Update video player
    videoPlayer.src = movie.videoUrl;
    playerTitle.textContent = movie.title;

    // Reset download status
    downloadStatus.style.display = 'none';
    statusText.textContent = '';
    progressFill.style.width = '0%';

    // Switch pages
    homePage.classList.remove('active');
    playerPage.classList.add('active');

    // Focus back button for accessibility
    backBtn.focus();
}

function closePlayer() {
    videoPlayer.pause();
    videoPlayer.src = '';
    
    playerPage.classList.remove('active');
    homePage.classList.add('active');
    
    moviesGrid.querySelector('.movie-card')?.focus();
}

// ============================================================================
// DOWNLOAD FUNCTIONALITY
// ============================================================================

async function downloadVideo() {
    const movie = appState.currentMovie;
    
    if (!movie || !movie.videoUrl) {
        showNotification('No video to download', 'error');
        return;
    }

    downloadBtn.disabled = true;
    downloadStatus.style.display = 'block';
    statusText.textContent = 'Preparing download...';
    progressBar.style.display = 'none';

    try {
        const response = await fetch(movie.videoUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const contentLength = response.headers.get('content-length');
        const total = parseInt(contentLength, 10);

        if (!total) {
            // Fallback for servers that don't send content-length
            downloadWithoutProgress(response, movie);
            return;
        }

        const reader = response.body.getReader();
        const chunks = [];
        let received = 0;

        statusText.textContent = 'Downloading...';
        progressBar.style.display = 'block';

        while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            chunks.push(value);
            received += value.length;

            const percentage = Math.round((received / total) * 100);
            progressFill.style.width = `${percentage}%`;
            statusText.textContent = `Downloading... ${percentage}%`;
        }

        const blob = new Blob(chunks, { type: 'video/mp4' });
        triggerDownload(blob, `${movie.title}.mp4`);

        statusText.textContent = '✓ Download complete! File saved to your device.';
        progressFill.style.width = '100%';

        setTimeout(() => {
            downloadStatus.style.display = 'none';
            downloadBtn.disabled = false;
        }, 3000);

    } catch (error) {
        console.error('Download error:', error);
        statusText.textContent = `❌ Download failed: ${error.message}`;
        downloadBtn.disabled = false;
    }
}

async function downloadWithoutProgress(response, movie) {
    try {
        const blob = await response.blob();
        triggerDownload(blob, `${movie.title}.mp4`);
        
        statusText.textContent = '✓ Download complete! File saved to your device.';
        setTimeout(() => {
            downloadStatus.style.display = 'none';
            downloadBtn.disabled = false;
        }, 3000);
    } catch (error) {
        statusText.textContent = `❌ Download failed: ${error.message}`;
        downloadBtn.disabled = false;
    }
}

function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => URL.revokeObjectURL(url), 100);
}

// ============================================================================
// FULLSCREEN FUNCTIONALITY
// ============================================================================

function toggleFullscreen() {
    const videoElement = videoPlayer;

    if (!document.fullscreenElement) {
        if (videoElement.requestFullscreen) {
            videoElement.requestFullscreen();
        } else if (videoElement.webkitRequestFullscreen) {
            videoElement.webkitRequestFullscreen();
        } else if (videoElement.mozRequestFullScreen) {
            videoElement.mozRequestFullScreen();
        } else if (videoElement.msRequestFullscreen) {
            videoElement.msRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================

function setupEventListeners() {
    // Navigation
    backBtn.addEventListener('click', closePlayer);
    
    // Download and Fullscreen
    downloadBtn.addEventListener('click', downloadVideo);
    fullscreenBtn.addEventListener('click', toggleFullscreen);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && playerPage.classList.contains('active')) {
            closePlayer();
        }
        
        if (e.key === 'f' && playerPage.classList.contains('active')) {
            toggleFullscreen();
        }
    });

    // Video player events
    videoPlayer.addEventListener('play', () => {
        appState.isPlaying = true;
    });

    videoPlayer.addEventListener('pause', () => {
        appState.isPlaying = false;
    });

    videoPlayer.addEventListener('error', () => {
        showNotification('Failed to load video. Check the video URL.', 'error');
    });
}

// ============================================================================
// UTILITIES
// ============================================================================

function showNotification(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // You can implement a toast notification here if desired
}
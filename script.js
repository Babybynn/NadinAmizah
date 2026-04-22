// Navbar scroll effect & mobile menu
window.addEventListener('scroll', () => {
    document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile hamburger menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Set active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === currentPage);
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Song modals
document.querySelectorAll('.song-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        const modalId = `modal${index + 1}`;
        const modal = document.getElementById(modalId);
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

// Close modals
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        closeBtn.closest('.modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});

window.addEventListener('click', e => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0.2s';
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Page transition effect - keep audio playing
document.querySelectorAll('.nav-link[href]').forEach(link => {
    if (link.getAttribute('href') !== window.location.pathname.split('/').pop()) {
        link.addEventListener('click', () => {
            // Fade out page, audio continues
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.3s';
        });
    }
});

// Background music control (shared across pages)
function initAudio() {
    const bgMusic = document.getElementById('bgMusic');
    const playPauseBtn = document.getElementById('playPause');
    const volumeSlider = document.getElementById('volumeSlider');
    
    if (!bgMusic || !playPauseBtn || !volumeSlider) return;
    
    let isPlaying = false;
    
    // Load & play on user interaction (browser policy)
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            isPlaying = false;
        } else {
            bgMusic.play().catch(e => console.log('Autoplay blocked:', e));
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            isPlaying = true;
        }
    });
    
    // Volume control
    volumeSlider.addEventListener('input', (e) => {
        bgMusic.volume = e.target.value;
    });
    
    // Auto-pause on modal open
    document.querySelectorAll('.song-card').forEach(() => {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.song-card') && isPlaying) {
                bgMusic.pause();
                playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                isPlaying = false;
            }
        });
    });
}

// Initialize audio when DOM loads
document.addEventListener('DOMContentLoaded', initAudio);

// Preload images for smooth experience
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

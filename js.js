// Global Variables
let isMusicPlaying = false;
let isDarkMode = false;
let daysSinceMet = 0;
let animationId = null;

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const musicToggle = document.getElementById('musicToggle');
const volumeSlider = document.getElementById('volumeSlider');
const darkModeToggle = document.getElementById('darkModeToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const daysCounter = document.getElementById('daysCounter');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const surpriseModal = document.getElementById('surpriseModal');
const closeModal = document.querySelector('.close');
const confettiCanvas = document.getElementById('confettiCanvas');
const floatingHeartsContainer = document.querySelector('.floating-hearts');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM loaded, starting initialization...');
    
    // Hide loading screen after 2.5 seconds
    setTimeout(() => {
        hideLoadingScreen();
    }, 2500);
});

function hideLoadingScreen() {
    console.log('⏳ Hiding loading screen...');
    loadingScreen.classList.add('hidden');
    
    setTimeout(() => {
        loadingScreen.style.display = 'none';
        initAllAnimations();
        console.log('✅ All animations initialized!');
    }, 600);
}

function initAllAnimations() {
    initEventListeners();
    initConfetti();
    createFloatingHearts();
    startScrollReveal();
    calculateDaysTogether();
}

// Event Listeners
function initEventListeners() {
    // Music controls
    musicToggle.addEventListener('click', toggleMusic);
    volumeSlider.addEventListener('input', adjustVolume);
    
    // Dark mode toggle
    darkModeToggle.addEventListener('click', toggleDarkMode);
    
    // Mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Modal close
    if (closeModal) {
        closeModal.addEventListener('click', closeSurprise);
    }
    
    // Smooth scrolling for nav links
    document.querySelectorAll('.nav-link, .scroll-to').forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
    
    // Close modal on outside click
    if (surpriseModal) {
        surpriseModal.addEventListener('click', (e) => {
            if (e.target === surpriseModal) closeSurprise();
        });
    }
}

// Music Controls
function toggleMusic() {
    if (!isMusicPlaying) {
        backgroundMusic.play().catch(e => {
            console.log('🎵 Autoplay prevented by browser');
        });
        musicToggle.innerHTML = '<span class="music-icon">⏸️</span><span class="music-text">Pause Music</span>';
        isMusicPlaying = true;
    } else {
        backgroundMusic.pause();
        musicToggle.innerHTML = '<span class="music-icon">🎵</span><span class="music-text">Play Music</span>';
        isMusicPlaying = false;
    }
}

function adjustVolume(e) {
    backgroundMusic.volume = e.target.value / 100;
}

// Dark Mode
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
}

// Mobile Menu
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Smooth Scrolling
function smoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href') || this.dataset.target;
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    toggleMobileMenu(); // Close mobile menu
}

// Days Counter
function calculateDaysTogether() {
    // Change this date to when you met
    const metDate = new Date('2023-01-15');
    const today = new Date();
    const diffTime = Math.abs(today - metDate);
    daysSinceMet = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    animateCounter(daysCounter, daysSinceMet);
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

// Surprise Modal
function openSurprise() {
    surpriseModal.style.display = 'flex';
    createHeartExplosion();
}

function closeSurprise() {
    surpriseModal.style.display = 'none';
}

// Confetti Effect
function initConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    let particles = [];
    let animationFrame = null;

    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function createParticle() {
        return {
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            size: Math.random() * 5 + 5,
            speedX: Math.random() * 3 - 1.5,
            speedY: Math.random() * 3 + 2,
            color: ['#ff9ff3', '#a29bfe', '#ff6b6b', '#feca57'][Math.floor(Math.random() * 4)],
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5,
            life: 100
        };
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        
        if (particles.length < 100) {
            particles.push(createParticle());
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            const particle = particles[i];
            
            ctx.save();
            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.rotation * Math.PI / 180);
            ctx.fillStyle = particle.color;
            ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
            ctx.restore();

            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.rotation += particle.rotationSpeed;
            particle.life--;

            if (particle.life <= 0 || particle.y > confettiCanvas.height) {
                particles.splice(i, 1);
            }
        }

        if (particles.length > 0) {
            animationFrame = requestAnimationFrame(animateConfetti);
        }
    }

    // Run confetti for 5 seconds
    animateConfetti();
    setTimeout(() => {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }
    }, 5000);
}

// Floating Hearts
function createFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '💙';
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
        floatingHeartsContainer.appendChild(heart);

        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 7000);
    }, 300);
}

// Heart Explosion for Modal
function createHeartExplosion() {
    const explosion = document.querySelector('.surprise-explosion');
    if (!explosion) return;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = ['💙', '🩵', '💎', '🔵'][Math.floor(Math.random() * 4)];
            heart.style.position = 'absolute';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.animation = 'heartExplosion 1s ease-out forwards';
            explosion.appendChild(heart);

            setTimeout(() => {
                if (heart.parentNode) heart.remove();
            }, 1000);
        }, i * 50);
    }
}

// Scroll Reveal Animations
function startScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    document.querySelectorAll('.section-title, .glass-card, .gallery-item, .reason-card, .timeline-item').forEach(el => {
        observer.observe(el);
    });
}

// Window Resize Handler
window.addEventListener('resize', () => {
    if (confettiCanvas) {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.1)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'transparent';
        navbar.style.backdropFilter = 'none';
    }
});

// Add heart explosion CSS animation (add to your CSS file)
const style = document.createElement('style');
style.textContent = `
    @keyframes heartExplosion {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(var(--mouse-x, 50%), var(--mouse-y, 50%)) scale(0) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
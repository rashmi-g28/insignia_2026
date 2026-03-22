// Street Art / Cartoon Canvas Background
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const particleCount = 60; 

// Shapes and spray paint
const colors = ['#ff0055', '#00e5ff', '#ffd700', '#39ff14', '#ffffff'];
const emojis = ['🎨', '💣', '💥', '🛹', '👾', '🔥', '⚡', '🎵', '🤘', '🧢', '👟'];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class EmojiRain {
    constructor(isFirstRun = false) {
        this.init(isFirstRun);
    }

    init(isFirstRun = false) {
        this.x = Math.random() * width;
        this.y = isFirstRun ? Math.random() * height : -Math.random() * height - 50;
        this.size = Math.random() * 30 + 20; // 20px to 50px font size
        this.speedY = Math.random() * 2 + 1; 
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.05;
        this.emoji = emojis[Math.floor(Math.random() * emojis.length)];
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        
        // Wrap around vertically and horizontally
        if (this.y > height + this.size * 2) {
            this.init();
            this.y = -this.size * 2;
        }
        if (this.x > width + this.size) this.x = -this.size;
        if (this.x < -this.size) this.x = width + this.size;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        ctx.font = `${this.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        ctx.shadowColor = '#000';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 3;
        
        ctx.fillText(this.emoji, 0, 0);

        ctx.restore();
    }
}

// Initial populate
for (let i = 0; i < particleCount; i++) {
    particles.push(new EmojiRain(true));
}
console.log(`Initialized ${particles.length} cartoon particles.`);

let drawSpray = false;
let spraySpots = [];

window.addEventListener('mousedown', () => drawSpray = true);
window.addEventListener('mouseup', () => drawSpray = false);
window.addEventListener('mousemove', (e) => {
    if (drawSpray) {
        spraySpots.push({ x: e.clientX, y: e.clientY, radius: Math.random() * 15 + 10, color: colors[Math.floor(Math.random()*colors.length)] });
    }
});

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw background spray paths (graffiti feature)
    spraySpots.forEach(spot => {
        ctx.beginPath();
        ctx.globalAlpha = 0.5;
        ctx.arc(spot.x, spot.y, spot.radius, 0, Math.PI*2);
        ctx.fillStyle = spot.color;
        ctx.fill();
        ctx.globalAlpha = 1.0;
    });
    
    // Draw animated cartoon particles
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    
    requestAnimationFrame(animate);
}

animate();

// Existing Header Scroll Effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Event Filtering — targets new flip-card elements
const filterBtns = document.querySelectorAll('.filter-btn');
const eventCards = document.querySelectorAll('.flip-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        eventCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px) scale(0.95)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 320);
            }
        });
    });
});

// Day Switching
function showDay(day) {
    const day1 = document.getElementById('day-1-timeline');
    const day2 = document.getElementById('day-2-timeline');
    const btns = document.querySelectorAll('.day-btn');

    btns.forEach(btn => btn.classList.remove('active'));

    if (day === 1) {
        day1.style.display = 'block';
        day2.style.display = 'none';
        btns[0].classList.add('active');
    } else {
        day1.style.display = 'none';
        day2.style.display = 'block';
        btns[1].classList.add('active');
    }

    // Trigger lucide icons for dynamic content
    lucide.createIcons();
}

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.setAttribute('data-lucide', 'x');
    } else {
        icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.querySelector('i').setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    });
});

// Cursor Glow
const cursorGlow = document.getElementById('cursor-glow');
window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// Gallery 3D Tilt Effect
const galleryItems = document.querySelectorAll('.gal-item');
galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = item.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;

        item.style.transform = `perspective(1000px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg) translateY(-8px)`;
        item.style.boxShadow = `${-x * 30}px ${-y * 30}px 50px rgba(0, 245, 255, 0.3)`;
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0)';
        item.style.boxShadow = 'none';
    });
});

// Scroll Reveal Observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
        }
    });
}, observerOptions);

// This will be applied to sections as they are added
document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal-hidden');
    observer.observe(section);
});

// Also observe custom elements that start with reveal-hidden
document.querySelectorAll('.reveal-hidden').forEach(el => {
    observer.observe(el);
});

// Stat Counter Animation
const stats = document.querySelectorAll('.stat-num');
let statsAnimated = false;

function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    stats.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const duration = 2000; // 2 seconds
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const value = Math.floor(progress * target);

            stat.innerText = value + (target > 500 ? '+' : '+');

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                stat.innerText = target + '+';
            }
        };
        requestAnimationFrame(update);
    });
}

// Observe about section for stats
const aboutSection = document.querySelector('.about-section');
const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateStats();
    }
}, { threshold: 0.5 });

if (aboutSection) statsObserver.observe(aboutSection);

// Timeline Scroll Progress
function updateTimelineProgress() {
    const progressLines = document.querySelectorAll('.timeline-progress-fill');
    
    progressLines.forEach(line => {
        const timeline = line.closest('.timeline');
        if (!timeline || timeline.style.display === 'none') return;
        
        const rect = timeline.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Calculate how much of the timeline is scrolled into view
        let progress = (windowHeight * 0.5 - rect.top) / rect.height;
        progress = Math.max(0, Math.min(1, progress));
        
        line.style.height = (progress * 100) + '%';
    });
}

window.addEventListener('scroll', updateTimelineProgress);

// Mouse Parallax for Raining Icons (Removed due to undefined 'icons')

// Creative Header Tilt
const headers = document.querySelectorAll('.section-header h2');
headers.forEach(header => {
    header.style.transition = 'transform 0.1s ease-out';
    window.addEventListener('mousemove', (e) => {
        const rect = header.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (e.clientX - centerX) / 20;
        const deltaY = (e.clientY - centerY) / 20;
        
        // Only tilt if mouse is somewhat near (within 400px)
        const distance = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));
        if (distance < 400) {
            header.style.transform = `perspective(1000px) rotateX(${-deltaY}deg) rotateY(${deltaX}deg)`;
        } else {
            header.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        }
    });
});


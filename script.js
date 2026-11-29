// ===================================
// TREASURE TRAIL SCROLL ANIMATION
// ===================================

const progressTrail = document.getElementById('progressTrail');
const travelDot = document.getElementById('travelDot');
const map = document.querySelector('.map');

const pathLength = progressTrail.getTotalLength();

progressTrail.style.strokeDasharray = pathLength;
progressTrail.style.strokeDashoffset = pathLength;

let ticking = false;

function updateTrail() {
    const rect = map.getBoundingClientRect();

    const start = window.innerHeight * 0.65;
    const end = window.innerHeight * 0.35;

    const progress = Math.max(
        0,
        Math.min(
            1,
            (start - rect.top) / (rect.height - start + end)
        )
    );

    const distance = progress * pathLength;

    // Draw trail based on scroll position
    progressTrail.style.strokeDashoffset = pathLength - distance;

    // Move the explorer dot
    const point = progressTrail.getPointAtLength(distance);

    travelDot.setAttribute('cx', point.x);
    travelDot.setAttribute('cy', point.y);

    // Activate emoji destinations
    document.querySelectorAll('.stop').forEach(stop => {
        const marker = stop.querySelector('.marker');
        const stopRect = stop.getBoundingClientRect();

        const reached = stopRect.top < window.innerHeight * 0.7;

        marker.classList.toggle('reached', reached);
    });

    ticking = false;
}

// ===================================
// OPTIMIZE SCROLL UPDATES
// ===================================

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateTrail);
        ticking = true;
    }
}, { passive: true });

// Update on resize
window.addEventListener('resize', updateTrail);


// ===================================
// PROJECT REVEAL ANIMATION
// ===================================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.stop-content').forEach(item => {
    observer.observe(item);
});


// ===================================
// INITIAL STATE
// ===================================

updateTrail();
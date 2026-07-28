// --- Typing Effect ---
const phrases = ["Full-Stack Software Engineer", "Java & .NET Developer", "Backend Enthusiast", "Problem Solver"];
let currentPhraseIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseBetween = 2000;

const typingElement = document.querySelector('.typing-text');

function typeEffect() {
    if (!typingElement) return;

    const currentPhrase = phrases[currentPhraseIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, currentCharIndex - 1);
        currentCharIndex--;
    } else {
        typingElement.textContent = currentPhrase.substring(0, currentCharIndex + 1);
        currentCharIndex++;
    }

    let speed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && currentCharIndex === currentPhrase.length) {
        speed = pauseBetween;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

// Start typing effect on load
document.addEventListener('DOMContentLoaded', () => {
    if(phrases.length > 0) typeEffect();
});

// --- Mobile Navigation Toggle ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    // Toggle Nav
    navLinks.classList.toggle('nav-active');
    
    // Burger Animation
    hamburger.classList.toggle('toggle');
});

// Close nav when a link is clicked
links.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
        }
    });
});

// --- Scroll Effects ---
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    // Header shadow and bg on scroll
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Reveal elements on scroll
    const reveals = document.querySelectorAll('.glass-panel');
    
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].style.opacity = '1';
            reveals[i].style.transform = 'translateY(0)';
        }
    }
});

// Initial state for scroll animation elements
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.glass-panel:not(.hero-content)');
    reveals.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
});

// --- 3D Tilt Effect ---
function initTilt(selector, { max = 10, scale = 1.02, lift = false } = {}) {
    document.querySelectorAll(selector).forEach(card => {
        card.classList.add('tilt-card');

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease-out';
        });

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * max;
            const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * max;
            const liftPart = lift ? ' translateY(-8px)' : '';

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})${liftPart}`;
            card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
            card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s ease';
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTilt('.hero-content', { max: 5, scale: 1.01 });
    initTilt('.project-card', { max: 10, scale: 1.03, lift: true });
});

// --- Form Submission (Formspree) ---
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;

        btn.disabled = true;
        btn.textContent = 'Sending...';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                btn.textContent = 'Message Sent!';
                btn.style.background = '#00b4d8';
                contactForm.reset();
            } else {
                btn.textContent = 'Failed to send';
                btn.style.background = '#e63946';
            }
        } catch (error) {
            btn.textContent = 'Failed to send';
            btn.style.background = '#e63946';
        }

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.disabled = false;
        }, 3000);
    });
}
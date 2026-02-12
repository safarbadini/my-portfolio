// 1. Loading Animation
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
    }, 500);
});

// 2. Typing Effect
const typeEffect = document.querySelector('.type-effect');
const words = ["Web Developer", "Creative Designer", "WordPress Expert", "Freelancer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        charIndex--;
        typeEffect.textContent = currentWord.substring(0, charIndex);
    } else {
        charIndex++;
        typeEffect.textContent = currentWord.substring(0, charIndex);
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 2000); // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500); // Pause before new word
    } else {
        setTimeout(type, isDeleting ? 100 : 200);
    }
}
type();

// 3. Navbar Sticky & Scroll Reveal
window.addEventListener('scroll', () => {
    // Sticky Nav
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('sticky', window.scrollY > 0);

    // Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
            reveal.classList.add('active');
            
            // Trigger Progress Bars if Skills section is revealed
            if(reveal.id === 'skills') {
                animateProgress();
            }
        }
    });

    // Update Active Link
    const sections = document.querySelectorAll('section');
    const navLi = document.querySelectorAll('.nav-links li a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLi.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});

// 4. Animate Progress Bars
function animateProgress() {
    const progressBars = document.querySelectorAll('.skill-bar .bar span');
    // Set widths based on CSS classes for demo purposes, 
    // normally you'd map this to data attributes
    const widths = {
        'html': '95%', 'js': '80%', 'wp': '90%', 
        'ps': '85%', 'ai': '80%', 'office': '95%'
    };
    
    progressBars.forEach(bar => {
        const classList = bar.className; // e.g., "html"
        if(widths[classList]) {
            bar.style.width = widths[classList];
        }
    });
}

// 5. Mobile Menu Toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 6. Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const icon = themeBtn.querySelector('i');
    if (body.classList.contains('light-mode')) {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
});

// 7. Testimonial Slider
const testimonials = document.querySelectorAll('.testimonial-card');
let testIndex = 0;

function slideTestimonials() {
    testimonials.forEach(card => card.classList.remove('active'));
    testIndex = (testIndex + 1) % testimonials.length;
    testimonials[testIndex].classList.add('active');
}
setInterval(slideTestimonials, 4000);

// 8. Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const msg = document.getElementById('form-message');

    if(name && email) {
        msg.style.color = 'var(--primary)';
        msg.textContent = "Thank you! I will get back to you soon.";
        this.reset();
    } else {
        msg.style.color = 'red';
        msg.textContent = "Please fill in all fields.";
    }
});

// 9. Canvas Particles Background (Lightweight)
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = (Math.random() * 1) - 0.5;
        this.speedY = (Math.random() * 1) - 0.5;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = 'rgba(100, 255, 218, 0.3)'; // Primary color with low opacity
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < 50; i++) { // 50 particles for lightweight
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

initParticles();
animateParticles();
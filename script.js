// --- NAVBAR TOGGLE ---
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links li a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
}));

// --- INTERSECTION OBSERVER FOR ANIMATIONS ---
const observerOptions = { threshold: 0.15 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            
            // Trigger Counter Animation if Stats are visible
            if (entry.target.querySelector(".counter")) {
                startCounters();
            }
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll(".hidden-bottom, .hidden-left, .hidden-right");
hiddenElements.forEach((el) => observer.observe(el));


// --- NUMBER COUNTER ANIMATION ---
function startCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        counter.innerText = '0';
        const updateCounter = () => {
            const target = +counter.getAttribute('data-target');
            const c = +counter.innerText;
            const increment = target / 100;

            if (c < target) {
                counter.innerText = `${Math.ceil(c + increment)}`;
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCounter();
    });
}

// --- TESTIMONIAL SLIDER ---
let currentSlide = 0;
const slides = document.querySelectorAll(".testimonial-card");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove("active");
        if (i === index) slide.classList.add("active");
    });
}

nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
});

prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
});

// Auto slide every 5 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 5000);


// --- FAQ ACCORDION ---
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.querySelector(".faq-question").addEventListener("click", () => {
        // Close other open items
        faqItems.forEach(i => {
            if (i !== item) i.classList.remove("active");
        });
        // Toggle current
        item.classList.toggle("active");
    });
});


// --- STICKY NAVBAR SHADOW ---
window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
    } else {
        nav.style.boxShadow = "0 2px 15px rgba(0,0,0,0.05)";
    }
});
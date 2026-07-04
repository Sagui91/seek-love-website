// ==============================
// Global Variables
// ==============================
let currentSlide = 0;
let slides = [];
let dots = [];
let inactivityTimer;

// ==============================
// Change Slide Function - GLOBAL
// ==============================
function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

function showSlide(n) {
    if (slides.length === 0) return;
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }

    if (n >= slides.length) {
        currentSlide = 0;
    } else if (n < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = n;
    }

    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
    }

    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(function() {
        showSlide(2);
    }, 20000);
}

// ==============================
// Initialize on Page Load
// ==============================
document.addEventListener('DOMContentLoaded', function() {
    slides = document.querySelectorAll('.slide');
    dots = document.querySelectorAll('.dot');
    
    if (slides.length > 0) {
        showSlide(0);

        // Dots click
        for (let i = 0; i < dots.length; i++) {
            dots[i].onclick = function() {
                showSlide(i);
            };
        }

        // Keyboard
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                changeSlide(-1);
            } else if (e.key === 'ArrowRight') {
                changeSlide(1);
            }
        });
    }

    // ==============================
    // Hamburger Menu
    // ==============================
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navMenu = document.getElementById('navMenu');

    if (hamburgerMenu && navMenu) {
        hamburgerMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
        });

        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !hamburgerMenu.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });

        const links = navMenu.querySelectorAll('a');
        for (let i = 0; i < links.length; i++) {
            links[i].addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        }
    }

    // ==============================
    // Contact Form
    // ==============================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            contactForm.style.display = 'none';
            formSuccess.classList.add('show');
            setTimeout(function() {
                contactForm.reset();
                contactForm.style.display = 'block';
                formSuccess.classList.remove('show');
            }, 5000);
        });
    }
});

// ==============================
// Project Page Slider
// ==============================
let currentProjectSlide = 0;
let projectSlides = [];
let projectDots = [];

function changeProjectSlide(direction) {
    showProjectSlide(currentProjectSlide + direction);
}

function goToProjectSlide(n) {
    showProjectSlide(n);
}

function showProjectSlide(n) {
    if (projectSlides.length === 0) return;
    
    for (let i = 0; i < projectSlides.length; i++) {
        projectSlides[i].classList.remove('active');
    }
    for (let i = 0; i < projectDots.length; i++) {
        projectDots[i].classList.remove('active');
    }

    if (n >= projectSlides.length) {
        currentProjectSlide = 0;
    } else if (n < 0) {
        currentProjectSlide = projectSlides.length - 1;
    } else {
        currentProjectSlide = n;
    }

    projectSlides[currentProjectSlide].classList.add('active');
    if (projectDots[currentProjectSlide]) {
        projectDots[currentProjectSlide].classList.add('active');
    }
}

// Initialize project slider on page load
document.addEventListener('DOMContentLoaded', function() {
    projectSlides = document.querySelectorAll('.project-slide');
    projectDots = document.querySelectorAll('.project-dot');
    
    if (projectSlides.length > 0) {
        showProjectSlide(0);

        // Keyboard navigation for project slider
        document.addEventListener('keydown', function(e) {
            if (projectSlides.length > 0) {
                if (e.key === 'ArrowLeft') {
                    changeProjectSlide(-1);
                } else if (e.key === 'ArrowRight') {
                    changeProjectSlide(1);
                }
            }
        });
    }
});

// Small Slider
let currentSmallSlide = 0;
const smallSlides = document.querySelectorAll('.small-slide');
const smallDots = document.querySelectorAll('.small-dot');

function showSmallSlide(n) {
    if (!smallSlides.length) return;
    
    if (n >= smallSlides.length) {
        currentSmallSlide = 0;
    } else if (n < 0) {
        currentSmallSlide = smallSlides.length - 1;
    } else {
        currentSmallSlide = n;
    }
    
    smallSlides.forEach(slide => slide.classList.remove('active'));
    smallDots.forEach(dot => dot.classList.remove('active'));
    
    smallSlides[currentSmallSlide].classList.add('active');
    smallDots[currentSmallSlide].classList.add('active');
}

function changeSmallSlide(direction) {
    showSmallSlide(currentSmallSlide + direction);
}

// Small slider arrows
document.querySelector('.small-arrow-prev')?.addEventListener('click', () => changeSmallSlide(-1));
document.querySelector('.small-arrow-next')?.addEventListener('click', () => changeSmallSlide(1));

// Small slider dots
smallDots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSmallSlide(index));
});

// Initialize small slider
if (smallSlides.length) {
    showSmallSlide(0);
}

// ==============================
// Project Text Scroll Animation
// ==============================
document.addEventListener('DOMContentLoaded', function() {
    const textEl = document.querySelector('.project-text-scroll');
    if (!textEl) return;
    textEl.classList.add('visible');
});

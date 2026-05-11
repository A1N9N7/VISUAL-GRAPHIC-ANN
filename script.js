/* =========================================================
   VISUAL GRAPHIC - PROFESSIONAL SCRIPT.JS
========================================================= */

/* ================= PRELOADER ================= */
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

/* ================= STICKY HEADER ================= */
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    header.classList.toggle("sticky", window.scrollY > 50);

});

/* ================= ACTIVE NAVIGATION ================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }

    });

});

/* ================= SCROLL REVEAL ANIMATION ================= */
const revealElements = document.querySelectorAll(
    ".service-card, .portfolio-item, .pricing-card, .testimonial-card, .feature-box"
);

const revealOnScroll = () => {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("show");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

/* ================= COUNTER ANIMATION ================= */
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = +counter.dataset.target;

        let count = 0;

        const speed = target / 120;

        const updateCounter = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.ceil(count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

        counterObserver.unobserve(counter);

    });

}, { threshold: 1 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

/* ================= PORTFOLIO FILTER ================= */
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active-filter");
        });

        button.classList.add("active-filter");

        portfolioItems.forEach(item => {

            if (
                filter === "all" ||
                item.classList.contains(filter)
            ) {

                item.style.display = "block";

                setTimeout(() => {
                    item.style.transform = "scale(1)";
                    item.style.opacity = "1";
                }, 100);

            } else {

                item.style.transform = "scale(0.8)";
                item.style.opacity = "0";

                setTimeout(() => {
                    item.style.display = "none";
                }, 300);

            }

        });

    });

});

/* ================= TESTIMONIAL AUTO SLIDER ================= */
const testimonials = document.querySelectorAll(".testimonial-card");

let testimonialIndex = 0;

function rotateTestimonials() {

    testimonials.forEach((card, index) => {

        card.style.opacity = "0.3";
        card.style.transform = "scale(0.9)";

        if (index === testimonialIndex) {

            card.style.opacity = "1";
            card.style.transform = "scale(1)";

        }

    });

    testimonialIndex++;

    if (testimonialIndex >= testimonials.length) {
        testimonialIndex = 0;
    }

}

if (testimonials.length > 0) {

    rotateTestimonials();

    setInterval(rotateTestimonials, 4000);

}

/* ================= HERO TEXT TYPING EFFECT ================= */
const typingText = document.querySelector(".typing-text");

const words = [
    "Logo Design",
    "Business Cards",
    "Flyer Design",
    "Brand Identity",
    "Social Media Graphics",
    "Creative Solutions"
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let currentLetters = "";

function typeEffect() {

    if (!typingText) return;

    if (wordIndex < words.length) {

        currentWord = words[wordIndex];

        currentLetters = currentWord.slice(0, letterIndex++);

        typingText.textContent = currentLetters;

        if (letterIndex > currentWord.length) {

            wordIndex++;
            letterIndex = 0;

            setTimeout(typeEffect, 1200);

        } else {

            setTimeout(typeEffect, 100);

        }

    } else {

        wordIndex = 0;

        setTimeout(typeEffect, 500);

    }

}

typeEffect();

/* ================= CONTACT FORM ================= */
const contactForm = document.querySelector("form");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const inputs = contactForm.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.border = "1px solid red";

                valid = false;

            } else {

                input.style.border =
                    "1px solid rgba(255,255,255,0.08)";
            }

        });

        if (valid) {

            const button = contactForm.querySelector("button");

            button.innerHTML = "Message Sent ✓";

            button.style.opacity = "0.8";

            setTimeout(() => {

                button.innerHTML = "Send Message";

                button.style.opacity = "1";

                contactForm.reset();

            }, 3000);

        }

    });

}

/* ================= PARALLAX EFFECT ================= */
window.addEventListener("scroll", () => {

    const scrollPosition = window.pageYOffset;

    const hero = document.querySelector("#home");

    if (hero) {

        hero.style.backgroundPositionY =
            scrollPosition * 0.5 + "px";

    }

});

/* ================= CUSTOM CURSOR ================= */
const cursor = document.createElement("div");

cursor.classList.add("custom-cursor");

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

/* ================= BUTTON HOVER GLOW ================= */
const buttons = document.querySelectorAll(
    "button, .hero-buttons a, .pricing-card a"
);

buttons.forEach(button => {

    button.addEventListener("mousemove", e => {

        const x = e.offsetX;
        const y = e.offsetY;

        button.style.setProperty("--x", x + "px");
        button.style.setProperty("--y", y + "px");

    });

});

/* ================= SMOOTH FADE-IN ================= */
const fadeElements = document.querySelectorAll(
    ".hero-content, .about-content, .contact-info, .contact-form"
);

const fadeObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-in");

        }

    });

}, {
    threshold: 0.2
});

fadeElements.forEach(element => {

    fadeObserver.observe(element);

});

/* ================= BACK TO TOP BUTTON ================= */
const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.classList.add("top-btn");

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topButton.classList.add("show-top");

    } else {

        topButton.classList.remove("show-top");

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* ================= CONSOLE BRAND MESSAGE ================= */
console.log(
    "%cVISUAL GRAPHIC DESIGN STUDIO",
    "color:#8b5cf6; font-size:24px; font-weight:bold;"
);

console.log(
    "%cCreative Design Experience Loaded Successfully",
    "color:#06b6d4; font-size:14px;"
);
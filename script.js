// ======================================
// LOADER
// ======================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1500);

});

// ======================================
// TYPING ANIMATION
// ======================================

const typing = document.getElementById("typing");

const words = [

    "Data Scientist",

    "Python Developer",

    "Machine Learning Enthusiast",

    "Power BI Developer",

    "Data Analyst"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();
// ======================================
// THREE.JS BACKGROUND
// ======================================

const canvas = document.getElementById("bg-canvas");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(

75,

window.innerWidth / window.innerHeight,

0.1,

1000

);

const renderer = new THREE.WebGLRenderer({

canvas: canvas,

alpha: true,

antialias: true

});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(window.devicePixelRatio);

camera.position.z = 6;

const starsGeometry = new THREE.BufferGeometry();

const starCount = 2000;

const positions = [];

for (let i = 0; i < starCount; i++) {

positions.push(

(Math.random() - 0.5) * 40,

(Math.random() - 0.5) * 40,

(Math.random() - 0.5) * 40

);

}

starsGeometry.setAttribute(

"position",

new THREE.Float32BufferAttribute(positions, 3)

);

const starsMaterial = new THREE.PointsMaterial({

color: 0xffffff,

size: 0.06,

transparent: true,

opacity: 0.8

});

const stars = new THREE.Points(

starsGeometry,

starsMaterial

);

scene.add(stars);

function animateBackground() {

requestAnimationFrame(animateBackground);

stars.rotation.y += 0.0008;

stars.rotation.x += 0.0003;

renderer.render(scene, camera);

}

animateBackground();

window.addEventListener("resize", () => {

camera.aspect = window.innerWidth / window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(

window.innerWidth,

window.innerHeight

);

});
// ===============================
// Shooting Star Cursor (Desktop + Mobile)
// ===============================

const cursor = document.getElementById("star-cursor");

function moveCursor(x, y) {

    cursor.style.left = x + "px";
    cursor.style.top = y + "px";

    const tail = document.createElement("div");
    tail.className = "star-tail";

    tail.style.left = x + "px";
    tail.style.top = y + "px";

    const angle = Math.random() * 360;

    tail.style.transform =
        `translate(-50%,-50%) rotate(${angle}deg)`;

    document.body.appendChild(tail);

    setTimeout(() => {
        tail.remove();
    }, 500);

}

// Desktop
document.addEventListener("mousemove", (e) => {
    moveCursor(e.clientX, e.clientY);
});

// Mobile
document.addEventListener("touchmove", (e) => {

    const touch = e.touches[0];

    moveCursor(touch.clientX, touch.clientY);

}, { passive: true });
// Mouse (Desktop)

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

    createTail(e.clientX, e.clientY);

});

// Finger Touch (Mobile)

document.addEventListener("touchmove", (e) => {

    const touch = e.touches[0];

    cursor.style.left = touch.clientX + "px";

    cursor.style.top = touch.clientY + "px";

    createTail(touch.clientX, touch.clientY);

}, { passive: true });

// Show cursor when finger touches

document.addEventListener("touchstart", (e) => {

    const touch = e.touches[0];

    cursor.style.display = "block";

    cursor.style.left = touch.clientX + "px";

    cursor.style.top = touch.clientY + "px";

});

// Hide cursor when touch ends

document.addEventListener("touchend", () => {

    cursor.style.display = "none";

});
// ===============================
// Scroll Reveal
// ===============================

const revealElements = document.querySelectorAll(
'.reveal-left, .reveal-right, .reveal-up'
);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);
// ======================================
// NAVBAR GLOW EFFECT
// ======================================

const navbar = document.querySelector(".navbar");

if (navbar) {

    navbar.addEventListener("mousemove", (e) => {

        const rect = navbar.getBoundingClientRect();

        navbar.style.setProperty("--x", (e.clientX - rect.left) + "px");

        navbar.style.setProperty("--y", (e.clientY - rect.top) + "px");

    });

}

// ======================================
// AUTO PLAY VIDEOS WHEN VISIBLE
// ======================================

const videos = document.querySelectorAll(".auto-video");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        const video = entry.target;

        if (entry.isIntersecting) {

            video.play().catch(() => {});

        } else {

            video.pause();

        }

    });

}, {

    threshold: 0.5

});

videos.forEach((video) => {

    observer.observe(video);

});

// ======================================
// SMOOTH SCROLL TO SECTIONS
// ======================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});
const reveals = document.querySelectorAll(
".reveal-left, .reveal-right, .reveal-up"
);

function revealScroll() {

    reveals.forEach((element) => {

        const top = element.getBoundingClientRect().top;
        const bottom = element.getBoundingClientRect().bottom;

        if (top < window.innerHeight - 100 && bottom > 100) {

            element.classList.add("show");

        } else {

            element.classList.remove("show");

        }

    });

}

window.addEventListener("scroll", revealScroll);
window.addEventListener("load", revealScroll);
// ==========================
// EMAIL JS
// ==========================

emailjs.init("pVCaCw4rF6dFOYnho");

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(e){

e.preventDefault();

const button = contactForm.querySelector("button");

button.innerHTML="Sending...";

button.disabled=true;

emailjs.sendForm(
    "service_6ar1oz1",
    "template_a2flknn",
    "#contact-form"
)

.then(()=>{

button.innerHTML="✔ Message Sent";

button.style.background="#16a34a";

alert("Message sent successfully!");

contactForm.reset();

setTimeout(()=>{

button.innerHTML='<i class="fas fa-paper-plane"></i> Send Message';

button.disabled=false;

button.style.background="";

},3000);

})

.catch((error)=>{

console.log("EmailJS Error:", error);

alert(
"Error:\n" +
JSON.stringify(error)
);

button.innerHTML='<i class="fas fa-paper-plane"></i> Send Message';

button.disabled=false;

});

});
/* Smooth scroll reveal animation */

const elements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add("show");
}
});
}, {
threshold: 0.1
});

elements.forEach(el => observer.observe(el));

/* Smooth scroll for navbar links */
document.querySelectorAll("a[href^='#']").forEach(anchor => {
anchor.addEventListener("click", function (e) {
e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
});

});

/* Navbar background change on scroll */
window.addEventListener("scroll", () => {
const navbar = document.querySelector(".navbar");

if (window.scrollY > 50) {
    navbar.style.background = "rgba(13,15,20,0.95)";
    navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
} else {
    navbar.style.background = "rgba(13,15,20,0.7)";
    navbar.style.boxShadow = "none";
}


});

/* Active skill hover glow effect */
const skills = document.querySelectorAll(".skill");

skills.forEach(skill => {
skill.addEventListener("mouseenter", () => {
skill.style.boxShadow = "0 0 15px rgba(108,99,255,0.6)";
});


skill.addEventListener("mouseleave", () => {
    skill.style.boxShadow = "none";
});


});

/* Typing effect for hero subtitle */
const subtitle = document.querySelector(".hero h2");

const text = "Aspiring Software Developer";
let index = 0;

function typeEffect() {
if (subtitle) {
subtitle.textContent = text.slice(0, index);
index++;


    if (index <= text.length) {
        setTimeout(typeEffect, 80);
    }
}


}

window.addEventListener("load", typeEffect);

var typed = new Typed(".text", {

    strings: [
        "Frontend Developer",
        "Web Designer",
        "UI/UX Designer",
        "Freelancer",
        "Content Creator"
    ],

    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true

});

const sections = document.querySelectorAll("section");

/* Add animation class automatically */
sections.forEach(sec => {
    sec.classList.add("reveal-active");
});

/* Scroll animation */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(sec => observer.observe(sec));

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

//  SCROLL REVEAL ANIMATION 
document.addEventListener('DOMContentLoaded', () => {
    
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: "0px 0px -80px 0px"
    });

    sections.forEach(section => {
        observer.observe(section);
    });

});

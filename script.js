// ===============================
// NAVBAR ACTIVE SECTION
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".card, .skill-card, .hero-text, .hero-image, .stat-box")
.forEach((el) => {
    el.classList.add("hidden");
    observer.observe(el);
});


// ===============================
// SMOOTH NAVIGATION SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ===============================
// HERO NAME TYPING EFFECT
// ===============================

const title = document.querySelector(".hero-text h1");

if(title){

    const originalText = title.innerText;

    title.innerText = "";

    let i = 0;

    function typingEffect(){

        if(i < originalText.length){

            title.innerHTML += originalText.charAt(i);

            i++;

            setTimeout(typingEffect, 50);

        }

    }

    typingEffect();
}


// ===============================
// CHANGING PROFESSIONAL TITLES
// ===============================

const roles = [
    "Administrative Professional",
    "System Administrator",
    "Executive Support Specialist",
    "MBA - Human Resource Management"
];

let roleIndex = 0;

const roleText = document.getElementById("role-text");

if(roleText){

    setInterval(() => {

        roleText.style.opacity = "0";

        setTimeout(() => {

            roleText.textContent = roles[roleIndex];

            roleText.style.opacity = "1";

            roleIndex++;

            if(roleIndex >= roles.length){
                roleIndex = 0;
            }

        }, 500);

    }, 3000);

}


// ===============================
// STATS COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".stat-box h3");

counters.forEach(counter => {

    const updateCounter = () => {

        const targetText = counter.innerText;

        const target = parseInt(targetText);

        let count = 0;

        const increment = target / 50;

        const timer = setInterval(() => {

            count += increment;

            if(count >= target){

                counter.innerText = targetText;
                clearInterval(timer);

            } else {

                counter.innerText = Math.ceil(count);

            }

        }, 30);

    };

    updateCounter();

});
tsParticles.load("tsparticles", {
    particles: {
        number: {
            value: 40
        },
        color: {
            value: "#00ff88"
        },
        links: {
            enable: true,
            color: "#00ff88",
            opacity: 0.15
        },
        move: {
            enable: true,
            speed: 1
        },
        opacity: {
            value: 0.3
        },
        size: {
            value: 2
        }
    }
});
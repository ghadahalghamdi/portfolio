/* ==========================================
        CURSOR GLOW
========================================== */

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    if (!glow) return;

    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;

});


/* ==========================================
        LOADER
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    const tl = gsap.timeline();

    tl.fromTo(

        ".loader-logo",

        {
            opacity: 0,
            scale: 0.75,
            rotate: -8
        },

        {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 1.2,
            ease: "power4.out"
        }

    )

    .to(

        ".loader-logo",

        {
            scale: 1.05,
            duration: .35,
            yoyo: true,
            repeat: 1
        }

    )

    .to(

        "#loader",

        {
            opacity: 0,
            duration: .8,
            delay: .3,
            onComplete: () => {

                loader.remove();

                heroAnimation();

            }

        }

    );

});


/* ==========================================
        HERO INTRO
========================================== */

function heroAnimation() {

    const tl = gsap.timeline();

    tl.from(

        ".navbar",

        {
            y: -80,
            opacity: 0,
            duration: .8,
            ease: "power3.out"
        }

    )

    .from(

        ".hero-tag",

        {
            y: 40,
            opacity: 0,
            duration: .6
        },

        "-=.3"

    )

    .from(

        ".hero h1",

        {
            y: 80,
            opacity: 0,
            duration: 1
        },

        "-=.2"

    )

    .from(

        ".hero h2",

        {
            y: 40,
            opacity: 0,
            duration: .6
        },

        "-=.6"

    )

    .from(

        ".hero p",

        {
            y: 40,
            opacity: 0,
            duration: .6
        },

        "-=.4"

    )

    .from(

        ".hero h3",

        {
            y: 40,
            opacity: 0,
            duration: .6
        },

        "-=.4"

    )

    .from(

        ".hero-buttons",

        {
            y: 40,
            opacity: 0,
            duration: .7
        },

        "-=.4"

    )

    .from(

        ".image-container",

        {
            scale: .85,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out"
        },

        "-=1"

    );

}


/* ==========================================
        LENIS SMOOTH SCROLL
========================================== 

const lenis = new Lenis({

    duration: 1.2,

    smoothWheel: true

});

function raf(time) {

    lenis.raf(time);

    requestAnimationFrame(raf);

}

requestAnimationFrame(raf);
*/
/* ==========================================
        ACTIVE NAV LINK
========================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});
/* ==========================================
        SCROLL REVEAL
========================================== */

const hiddenSections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},
{
    threshold:.15
});

hiddenSections.forEach(section=>{

    section.classList.add("fade-section");

    observer.observe(section);

});
/* ==========================================
        3D CARDS
========================================== */

const cards = document.querySelectorAll(

".project-card,.timeline-content,.skill-list span"

);

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width)-0.5)*10;

        const rotateX = ((y / rect.height)-0.5)*-10;

        card.style.transform=

        `perspective(1000px)

        rotateX(${rotateX}deg)

        rotateY(${rotateY}deg)

        translateY(-6px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="";

    });

});
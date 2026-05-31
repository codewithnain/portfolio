// ==========================
// DARK MODE TOGGLE
// ==========================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeBtn.classList.remove("fa-moon");
        themeBtn.classList.add("fa-sun");
    }
    else{
        themeBtn.classList.remove("fa-sun");
        themeBtn.classList.add("fa-moon");
    }

});


// ==========================
// TYPING ANIMATION
// ==========================

const typingText = document.getElementById("typing");

const words = [
    "Web Developer",
    "DSA Learner",
    "Frontend Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    let currentWord = words[wordIndex];

    if(!isDeleting){

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if(charIndex === currentWord.length){

            isDeleting = true;

            setTimeout(typeEffect, 1000);

            return;
        }
    }
    else{

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if(charIndex === 0){

            isDeleting = false;

            wordIndex++;

            if(wordIndex === words.length){
                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        isDeleting ? 70 : 120
    );
}

typeEffect();


// ==========================
// CONTACT FORM
// ==========================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");

    form.reset();

});


// ==========================
// ACTIVE NAVBAR LINK
// ==========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === "#" + current
        ){
            link.classList.add("active");
        }

    });

});


// ==========================
// SIMPLE SCROLL ANIMATION
// ==========================

const cards = document.querySelectorAll(
    ".skill-card, .project-box"
);

function revealCards(){

    cards.forEach(card => {

        const cardTop =
            card.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if(cardTop < windowHeight - 100){

            card.style.opacity = "1";
            card.style.transform =
                "translateY(0)";
        }

    });

}

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(50px)";

    card.style.transition =
        "all 0.8s ease";

});

window.addEventListener(
    "scroll",
    revealCards
);

revealCards();


// ==========================
// HERO BUTTON
// ==========================

const hireBtn =
document.querySelector(".home .btn");

hireBtn.addEventListener("click", () => {

    document
        .getElementById("contact")
        .scrollIntoView({
            behavior: "smooth"
        });

});
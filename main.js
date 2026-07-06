/* ==========================================
   PRELOADER
========================================== */

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.style.opacity = "0";

        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);

    }, 600);

});


/* ==========================================
   TYPING EFFECT
========================================== */

const typing = document.getElementById("typing");

const words = [

    "ECE Student",

    "Embedded Systems Developer",

    "IoT Enthusiast",

    "Full Stack Developer",

    "Python Programmer",

    "AI Enthusiast"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typing) return;

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex);

        charIndex++;

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }

    else {

        typing.textContent = current.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)

                wordIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}


/* ==========================================
   SCROLL TO TOP
========================================== */

const topBtn = document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

if(topBtn){

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}


/* ==========================================
   STICKY NAVBAR
========================================== */

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.background="rgba(5,8,22,.85)";

header.style.backdropFilter="blur(18px)";

}else{

header.style.background="transparent";

}

});


/* ==========================================
   SCROLL REVEAL
========================================== */

const reveals=document.querySelectorAll(".section");

function revealSections(){

const trigger=window.innerHeight-120;

reveals.forEach(section=>{

const top=section.getBoundingClientRect().top;

if(top<trigger){

section.style.opacity="1";

section.style.transform="translateY(0)";

}

});

}

reveals.forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(70px)";

section.style.transition="all .8s ease";

});

window.addEventListener("scroll",revealSections);

revealSections();


/* ==========================================
   ACTIVE NAVBAR
========================================== */

const sections=document.querySelectorAll("section");

const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(sec=>{

const top=sec.offsetTop-150;

const height=sec.offsetHeight;

if(pageYOffset>=top){

current=sec.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters=document.querySelectorAll(".stat-box h2");

let counterStarted=false;

function runCounter(){

if(counterStarted) return;

counterStarted=true;

counters.forEach(counter=>{

const target=parseInt(counter.innerText);

let count=0;

const speed=target/60;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count)+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

};

update();

});

}

window.addEventListener("scroll",()=>{

const stats=document.querySelector(".stats");

if(stats){

const top=stats.getBoundingClientRect().top;

if(top<window.innerHeight-100){

runCounter();

}

}

});
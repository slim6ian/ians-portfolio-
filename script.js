```javascript
// =============================
// TYPING EFFECT
// =============================


const text = [
    "ICT Professional",
    "IT Support Technician",
    "Web Developer",
    "Cybersecurity Enthusiast",
    "Linux Administrator"
];


let textIndex = 0;
let charIndex = 0;

const typingElement = document.querySelector(".hero h2");


function typeEffect(){

    if(charIndex < text[textIndex].length){

        typingElement.textContent += text[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,100);

    }

    else{

        setTimeout(eraseEffect,1500);

    }

}



function eraseEffect(){

    if(charIndex > 0){

        typingElement.textContent =
        text[textIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(eraseEffect,50);

    }

    else{

        textIndex++;

        if(textIndex >= text.length){

            textIndex = 0;

        }

        setTimeout(typeEffect,500);

    }

}


window.onload = function(){

    typingElement.textContent="";

    typeEffect();

};





// =============================
// SCROLL REVEAL ANIMATION
// =============================


const sections = document.querySelectorAll("section");


window.addEventListener("scroll",()=>{


sections.forEach(section=>{


const position = section.getBoundingClientRect().top;


const screenHeight = window.innerHeight;


if(position < screenHeight - 100){

section.style.opacity="1";

section.style.transform="translateY(0)";

}


});


});






// =============================
// ACTIVE NAVIGATION
// =============================


const links = document.querySelectorAll("nav ul li a");


window.addEventListener("scroll",()=>{


let current="";


sections.forEach(section=>{


const sectionTop = section.offsetTop - 100;


if(scrollY >= sectionTop){

current = section.getAttribute("id");

}


});



links.forEach(link=>{


link.classList.remove("active");


if(link.getAttribute("href") === "#" + current){

link.classList.add("active");

}


});


});







// =============================
// MOBILE MENU SUPPORT
// =============================


const menuButton = document.createElement("button");


menuButton.innerHTML="☰";


menuButton.className="menu-btn";


document.querySelector("nav").prepend(menuButton);



menuButton.onclick=function(){


document.querySelector("nav ul")
.classList.toggle("show");


};






// =============================
// WELCOME MESSAGE
// =============================


console.log(
"Welcome to Slim's ICT Portfolio. Building technology solutions."
);





// =============================
// PROJECT CARD EFFECT
// =============================


const cards =
document.querySelectorAll(".project-card");



cards.forEach(card=>{


card.addEventListener("mouseenter",()=>{


card.style.transition="0.3s";

card.style.transform="translateY(-10px)";


});



card.addEventListener("mouseleave",()=>{


card.style.transform="translateY(0)";


});


});

```


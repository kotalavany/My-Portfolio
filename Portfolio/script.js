const text = [
    "Python Full Stack Developer",
    "Frontend Developer",
    "Django Developer",
    "Web Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

    if (count === text.length) {
        count = 0;
    }

    currentText = text[count];

    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if (letter.length === currentText.length) {

        count++;

        index = 0;

        setTimeout(type, 1000);

    } else {

        setTimeout(type, 120);

    }

})();
const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".about").forEach((el)=>{

    observer.observe(el);

});
window.addEventListener("load",()=>{

    document.querySelectorAll(".progress-bar")
    .forEach(bar=>{

        let width = bar.style.width;

        bar.style.width = "0";

        setTimeout(()=>{

            bar.style.width = width;

        },500);

    });

});

document.querySelector(".contact-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank You! Your message has been sent successfully.");

    this.reset();

});
const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});
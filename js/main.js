 const languageCards=document.querySelectorAll(".language-card");

const languageObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.2});

languageCards.forEach((card,index)=>{

card.style.transitionDelay=`${index*0.15}s`;

languageObserver.observe(card);

});


const courses=document.querySelectorAll(".course-card");

const courseObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.2});

courses.forEach((card,index)=>{

card.style.transitionDelay=`${index*.2}s`;

courseObserver.observe(card);

});


const contactItems=document.querySelectorAll(".info-box,.contact-form");

const contactObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.2});

contactItems.forEach((item,index)=>{

item.style.opacity="0";
item.style.transform="translateY(50px)";
item.style.transition=".8s";
item.style.transitionDelay=`${index*.2}s`;

contactObserver.observe(item);

});

document.addEventListener("DOMContentLoaded",()=>{

document.querySelectorAll(".info-box,.contact-form").forEach(item=>{

item.classList.add("animate");

});

});


const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const menuIcon = menuBtn.querySelector("i");

menuBtn.onclick = () => {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){

        menuIcon.classList.replace("bx-menu","bx-x");

    }else{

        menuIcon.classList.replace("bx-x","bx-menu");

    }

};
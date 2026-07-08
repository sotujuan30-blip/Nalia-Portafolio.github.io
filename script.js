//==============================
// MENU RESPONSIVE
//==============================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.onclick = () => {

    nav.classList.toggle("active");

    if(nav.classList.contains("active")){
        menuBtn.innerHTML = '<i class="fas fa-xmark"></i>';
    }else{
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }

}

//==============================
// CERRAR MENU AL HACER CLICK
//==============================

document.querySelectorAll("nav a").forEach(link=>{

link.onclick=()=>{

nav.classList.remove("active");

menuBtn.innerHTML='<i class="fas fa-bars"></i>';

}

});

//==============================
// HEADER AL HACER SCROLL
//==============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.style.background="rgba(5,8,22,.95)";
header.style.padding="16px 9%";
header.style.boxShadow="0 10px 30px rgba(0,0,0,.35)";

}else{

header.style.background="rgba(5,8,22,.75)";
header.style.padding="22px 9%";
header.style.boxShadow="none";

}

});

//==============================
// REVELAR ELEMENTOS
//==============================

const reveals=document.querySelectorAll(
".hero-text,.hero-image,.about-image,.about-text,.skill,.project,.service,.contact form"
);

function reveal(){

reveals.forEach(el=>{

const top=el.getBoundingClientRect().top;

if(top<window.innerHeight-100){

el.classList.add("show");

}

});

}

window.addEventListener("scroll",reveal);

reveal();

//==============================
// CONTADOR
//==============================

const numbers=document.querySelectorAll(".about-info h3");

numbers.forEach(number=>{

const target=number.innerText;

if(target.includes("+") || target.includes("%")){

let value=parseInt(target);

let count=0;

const timer=setInterval(()=>{

count++;

number.innerText=count;

if(target.includes("+")){

number.innerText=count+"+";

}

if(target.includes("%")){

number.innerText=count+"%";

}

if(count>=value){

clearInterval(timer);

number.innerText=target;

}

},25);

}

});

//==============================
// BOTON SUBIR
//==============================

const topBtn=document.createElement("div");

topBtn.innerHTML='<i class="fas fa-arrow-up"></i>';

topBtn.className="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("active");

}else{

topBtn.classList.remove("active");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}
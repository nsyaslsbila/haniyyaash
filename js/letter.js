const music = document.getElementById("bgMusic");

window.addEventListener("load", () => {

music.play().catch(() => {

document.body.addEventListener("click", () => {
music.play();
},{ once:true });

});

});

/* IMMORTAL FALL */

const container =
document.getElementById("falling-container");

function createLogo(){

const logo =
document.createElement("img");

logo.src =
"../img/immortal.png";

logo.classList.add("falling-logo");

const size =
20 + Math.random()*30;

logo.style.width =
size + "px";

logo.style.left =
Math.random()*100 + "vw";

logo.style.animationDuration =
(8 + Math.random()*6) + "s";

container.appendChild(logo);

setTimeout(() => {
logo.remove();
},15000);

}

for(let i=0;i<40;i++){
setTimeout(createLogo,i*200);
}

setInterval(createLogo,350);

/* ANIMATION PARAGRAPH */

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{
threshold:0.1
}

);

document
.querySelectorAll(".letter-content p")
.forEach((p)=>{

observer.observe(p);

});
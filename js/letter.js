const music =
document.getElementById(
"bgMusic"
);

window.addEventListener(
"load",
()=>{

music.play().catch(()=>{

document.body.addEventListener(
"click",
()=>{

music.play();

},
{once:true}
);

});

}
);

const container =
document.getElementById(
"falling-container"
);

function createLogo(){

const logo =
document.createElement("img");

logo.src =
"../img/immortal.png";

logo.classList.add(
"falling-logo"
);

const size =
25 + Math.random()*30;

logo.style.width =
size + "px";

logo.style.left =
Math.random()*100 + "vw";

logo.style.animationDuration =
(6 + Math.random()*6) + "s";

container.appendChild(
logo
);

setTimeout(()=>{

logo.remove();

},12000);

}

setInterval(
createLogo,
400
);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"show"
);

}

});

},

{
threshold:0.15
}

);

document
.querySelectorAll(
".letter-content p"
)
.forEach(p=>{

observer.observe(p);

});
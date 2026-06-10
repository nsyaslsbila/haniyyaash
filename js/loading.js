/* FALLING IMMORTAL */

const container =
document.getElementById("falling-container");

function createLogo(){

const logo =
document.createElement("img");

logo.src =
"../img/immortal.png";

logo.classList.add(
"falling-logo"
);

const size =
20 + Math.random()*25;

logo.style.width =
size + "px";

logo.style.left =
Math.random()*100 + "vw";

logo.style.animationDuration =
(6 + Math.random()*5) + "s";

container.appendChild(
logo
);

setTimeout(()=>{

logo.remove();

},12000);

}

for(let i=0;i<35;i++){

setTimeout(
createLogo,
i*180
);

}

setInterval(
createLogo,
300
);

/* REDIRECT KE LETTER */

setTimeout(()=>{

window.location.href =
"letter.html";

},4000);
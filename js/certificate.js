const button =
document.getElementById("secretBtn");

button.addEventListener("click",()=>{

document.body.style.transition =
"1s";

document.body.style.opacity =
"0";

setTimeout(()=>{

window.location.href =
"loading.html";

},1000);

});
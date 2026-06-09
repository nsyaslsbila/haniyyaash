const text =
"Hi, abang proplayer yang katanya udah Immortal! 👑 Ayo tebak passwordnya dulu 😋";

const typingText =
document.getElementById("typingText");

let index = 0;

function typeText() {
    if(index < text.length){
        typingText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeText,40);
    }
}

typeText();

let password = "";

const correctPassword = "310806";

const dots = document.querySelectorAll(".dot");

function updateDots(){

    dots.forEach((dot,index)=>{

        if(index < password.length){
            dot.style.background = "#ffd86b";
        }else{
            dot.style.background = "transparent";
        }

    });

}

function pressKey(number){

    if(password.length >= 6) return;

    password += number;

    updateDots();

    if(password.length === 6){
        checkPassword();
    }

}

function deleteLast(){

    password = password.slice(0,-1);

    updateDots();

}

function checkPassword(){

    const feedback =
    document.getElementById("feedbackMsg");

    if(password === correctPassword){

        feedback.innerHTML =
        "✨ Password Benar ✨";

        document.getElementById(
        "rankUnlock"
        ).style.display = "flex";

        setTimeout(()=>{

            window.location.href =
            "memorymatch.html";

        },2500);

    }else{

        feedback.innerHTML =
        "yah salah :(";

        password = "";

        updateDots();

    }

}
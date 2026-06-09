const heroes = [

"../img/fanny.jpeg",
"../img/hayabusa.jpeg",
"../img/kagura.jpeg",
"../img/ling.jpeg",
"../img/nana.jpeg",
"../img/xavier.jpeg"

];

let cardsArray = [...heroes, ...heroes];

cardsArray.sort(() => Math.random() - 0.5);

const board = document.getElementById("gameBoard");

let firstCard = null;
let secondCard = null;

let lockBoard = false;

let moves = 0;
let pairs = 0;

cardsArray.forEach(hero => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
    
    <div class="card-inner">

        <div class="back">
            ?
        </div>

        <div class="front">
            <img src="${hero}">
        </div>

    </div>

    `;

    card.dataset.hero = hero;

    board.appendChild(card);

    card.addEventListener("click", flipCard);

});

function flipCard(){

    if(lockBoard) return;

    if(this === firstCard) return;

    this.classList.add("flip");

    if(!firstCard){

        firstCard = this;
        return;
    }

    secondCard = this;

    moves++;

    document.getElementById("moves").innerText = moves;

    checkMatch();

}

function checkMatch(){

    const match =
    firstCard.dataset.hero ===
    secondCard.dataset.hero;

    if(match){

        disableCards();

    }else{

        unflipCards();

    }

}

function disableCards(){

    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    pairs++;

    document.getElementById("pairs")
    .innerText =
    `${pairs} / 6 Pairs`;

    resetBoard();

    if(pairs === 6){

        setTimeout(()=>{

            document
            .getElementById("winPopup")
            .style.display = "flex";

        },1000);

    }

}

function unflipCards(){

    lockBoard = true;

    setTimeout(()=>{

        firstCard.classList.remove("flip");
        secondCard.classList.remove("flip");

        resetBoard();

    },800);

}

function resetBoard(){

    firstCard = null;
    secondCard = null;

    lockBoard = false;

}

function nextPage(){

    window.location.href =
    "certificate.html";

}
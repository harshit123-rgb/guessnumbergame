let randomNumber = parseInt(Math.random() * 100 + 1);

const submit = document.getElementById("subt");
const userInput = document.getElementById("guessField");
const guessSlot = document.querySelector(".guesses");
const remaining = document.querySelector(".lastResult");
const lowOrHi = document.querySelector(".lowOrHi");
const startover = document.querySelector(".resultParas");
const p = document.createElement("p");

let preGuess = [];
let numguess = 1;
let playGame = true;
if (playGame) {
  submit.addEventListener("click", function (e) {
    e.preventDefault();
    const Guess = parseInt(userInput.value);
    validateGuess(Guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess) || guess < 1 || guess > 100) {
    alert("Please enter a valid number between 1 and 100.");
    
  } else {
    preGuess.push(guess);
    if (numguess === 11) {
      displayGuess(guess);
      displayMessage(`Game over. Random number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}
function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage("you guested it right ");
    endGame();
  } else if (guess < randomNumber) {
    displayMessage("Number is TOOO low");
  } else if (guess > randomNumber) {
    displayMessage("Number is TOOO High");
  }
}
function displayGuess(guess) {
  userInput.value = "";
  guessSlot.innerHTML += `${guess}, `;
  numguess++;
  remaining.innerHTML = `You have ${11 - numguess} guesses left.`;
}
function displayMessage(message) {
  lowOrHi.innerHTML = `<h2>${message}</h2>`;
}
function endGame() {
  userInput.value = "";
  userInput.setAttribute("disabled", "");
  p.classList.add("button");
  p.innerHTML = `<h2 id="newGame">START NEW GAME</h2>`;
  startover.appendChild(p);
  playGame = false;
  newGame();
}

function newGame() {
    const nenewgamebutton=document.getElementById("newGame");
    nenewgamebutton.addEventListener("click", function () {
        randomNumber = parseInt(Math.random() * 100 + 1);
        preGuess = [];
        numguess = 1;
        guessSlot.innerHTML = "";
        remaining.innerHTML =`${11-numguess} `;
        lowOrHi.innerHTML = "";
        userInput.removeAttribute("disabled");
        userInput.value = "";
        playGame = true;
        p.remove();
    });
}

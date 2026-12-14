let inputNumber = document.querySelector(".number");
let guessButton = document.querySelector(".guess");
let resetButton = document.querySelector(".refresh");

let randomNumber = Math.floor(Math.random() * 100) + 1;
let result = document.querySelector(".result");

let attempts = 0;

function checkGuess() {
  let userGuess = parseInt(inputNumber.value);
  if (isNaN(userGuess) || userGuess > 100 || userGuess <= 0) {
    return alert("Enter a Valid Number : (");
  }
  if (userGuess === randomNumber) {
    attempts++;
    result.textContent = `Congratulations! You guessed the number in ${attempts} attempts!`;
    guessButton.disabled = true;
  } else if (userGuess < randomNumber) {
    attempts++;
    result.textContent = "Too low! Try again.";
  } else if (userGuess > randomNumber) {
    attempts++;
    result.textContent = "Too high! Try again.";
  }
}

inputNumber.addEventListener("input", function () {
  let userGuess = parseInt(inputNumber.value);
  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    document.querySelector(".result").textContent =
      "Please enter a valid number between 1 and 100.";
  } else {
    result.textContent = "";
  }
});
guessButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", function () {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  document.querySelector(".result").textContent = "";
  document.querySelector(".number").value = "";
  attempts = 0;
  guessButton.disabled = false;
});

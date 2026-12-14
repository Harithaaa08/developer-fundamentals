let expressionDisplay = document.getElementById("expression");
let numbers = document.querySelectorAll(".number");
let resultDisplay = document.getElementById("result");
let operators = document.querySelectorAll(".operator");

let currentInput = "";
let currentOperation = "";
let previousInput = "";
let resultCalculated = false;

// Number buttons
numbers.forEach((number) => {
  number.addEventListener("click", () => {
    if (resultCalculated) {
      currentInput = "";
      previousInput = "";
      currentOperation = "";
      resultCalculated = false;
    }

    currentInput += number.textContent;

    expressionDisplay.textContent = currentOperation
      ? previousInput + " " + currentOperation + " " + currentInput
      : currentInput;

    resultDisplay.textContent = currentInput;
  });
});

// All Clear
let clear = document.getElementById("allclear");

clear.addEventListener("click", () => {
  currentInput = "";
  previousInput = "";
  currentOperation = "";
  resultCalculated = false;

  expressionDisplay.textContent = "";
  resultDisplay.textContent = "";
});

// Delete
let deleteBtn = document.getElementById("delete");

deleteBtn.addEventListener("click", () => {
  if (resultCalculated) return;

  currentInput = currentInput.slice(0, -1);

  expressionDisplay.textContent = currentOperation
    ? previousInput + " " + currentOperation + " " + currentInput
    : currentInput;

  resultDisplay.textContent = currentInput;
});

// Operator buttons
operators.forEach((operator) => {
  operator.addEventListener("click", () => {
    if (currentInput === "" && previousInput === "") return;

    if (resultCalculated) {
      currentInput = previousInput;
      resultCalculated = false;
    }

    if (currentInput === "") return;

    previousInput = currentInput;
    currentInput = "";
    currentOperation = operator.textContent;

    expressionDisplay.textContent =
      previousInput + " " + currentOperation + " ";
  });
});

// Decimal button
let decimalBtn = document.querySelector(".decimal");

decimalBtn.addEventListener("click", () => {
  if (resultCalculated) {
    currentInput = "";
    previousInput = "";
    currentOperation = "";
    resultCalculated = false;
  }

  if (!currentInput.includes(".")) {
    currentInput += ".";

    expressionDisplay.textContent = currentOperation
      ? previousInput + " " + currentOperation + " " + currentInput
      : currentInput;

    resultDisplay.textContent = currentInput;
  }
});

// Calculate result
function calculateResult() {
  if (previousInput === "" || currentOperation === "" || currentInput === "") {
    return;
  }

  let prev = parseFloat(previousInput);
  let curr = parseFloat(currentInput);
  let result;

  if (currentOperation === "+") {
    result = prev + curr;
  } else if (currentOperation === "-") {
    result = prev - curr;
  } else if (currentOperation === "*") {
    result = prev * curr;
  } else if (currentOperation === "%") {
    result = prev % curr;
  } else if (currentOperation === "/") {
    if (curr === 0) {
      resultDisplay.textContent = "Error: Division by zero";
      return;
    }

    result = prev / curr;
  } else {
    return;
  }

  expressionDisplay.textContent =
    previousInput + " " + currentOperation + " " + currentInput + " =";

  resultDisplay.textContent = result;

  previousInput = String(result);
  currentInput = "";
  currentOperation = "";
  resultCalculated = true;
}

// Equal button
let equalBtn = document.getElementById("total");

equalBtn.addEventListener("click", () => {
  calculateResult();
});

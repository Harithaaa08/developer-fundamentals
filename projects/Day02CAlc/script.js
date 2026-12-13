let expressionDisplay = document.getElementById("expression");
let numbers = document.querySelectorAll(".number");
let resultDisplay = document.getElementById("result");

let operators = document.querySelectorAll(".operator");
let firstNumber = null;
let selectedOperator = "";
let secondNumber = null;
let runningResult = null;
let currentNumber = null;

numbers.forEach((number) => {
  number.addEventListener("click", () => {
    expressionDisplay.textContent += number.textContent;
    resultDisplay.textContent = expressionDisplay.textContent;
    currentNumber = parseFloat(expressionDisplay.textContent);
  });
});
let currentExpression = "";

let clear = document.getElementById("allclear");
clear.addEventListener("click", () => {
  expressionDisplay.textContent = "";
  resultDisplay.textContent = "";
});
let deleteBtn = document.getElementById("delete");
deleteBtn.addEventListener("click", () => {
  expressionDisplay.textContent = expressionDisplay.textContent.slice(0, -1);
});

operators.forEach((operator) => {
  operator.addEventListener("click", () => {
    firstNumber = parseFloat(expressionDisplay.textContent);
    currentNumber = firstNumber;
    selectedOperator = operator.textContent;
    currentExpression =
      expressionDisplay.textContent + " " + selectedOperator + " ";
    expressionDisplay.textContent = currentExpression;
  });
});

let decimalBtn = document.querySelector(".decimal");
decimalBtn.addEventListener("click", () => {
  if (!expressionDisplay.textContent.includes(".")) {
    expressionDisplay.textContent += ".";
  }
});

let equalBtn = document.getElementById("total");
equalBtn.addEventListener("click", () => {
  secondNumber = parseFloat(expressionDisplay.textContent);
  if (isNaN(firstNumber) || isNaN(secondNumber)) {
    expressionDisplay.textContent = "Error: Invalid input";
    return;
  }
  if (selectedOperator === "+") {
    resultDisplay.textContent = firstNumber + secondNumber;
  } else if (selectedOperator === "-") {
    resultDisplay.textContent = firstNumber - secondNumber;
  } else if (selectedOperator === "*") {
    resultDisplay.textContent = firstNumber * secondNumber;
  } else if (selectedOperator === "%") {
    resultDisplay.textContent = firstNumber % secondNumber;
  } else if (selectedOperator === "/") {
    if (secondNumber === 0) {
      expressionDisplay.textContent = "Error: Division by zero";
      return;
    }
    resultDisplay.textContent = firstNumber / secondNumber;
  }
});

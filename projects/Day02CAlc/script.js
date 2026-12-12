let display = document.querySelector(".value input");
let numbers = document.querySelectorAll(".number");

numbers.forEach((number) => {
  number.addEventListener("click", () => {
    display.value += number.textContent;
  });
});
let clear = document.getElementById("allclear");
clear.addEventListener("click", () => {
  display.value = "";
});
let deleteBtn = document.getElementById("delete");
deleteBtn.addEventListener("click", () => {
  display.value = display.value.slice(0, -1);
});

let operators = document.querySelectorAll(".operator");
let firstNumber = null;
let selectedOperator = "";
let secondNumber = null;

operators.forEach((operator) => {
  operator.addEventListener("click", () => {
    firstNumber = parseFloat(display.value);
    selectedOperator = operator.textContent;
    display.value = "";
  });
});

let equalBtn = document.getElementById("total");
equalBtn.addEventListener("click", () => {
  secondNumber = parseFloat(display.value);
  if (selectedOperator === "+") {
    display.value = firstNumber + secondNumber;
  } else if (selectedOperator === "-") {
    display.value = firstNumber - secondNumber;
  } else if (selectedOperator === "*") {
    display.value = firstNumber * secondNumber;
  } else if (selectedOperator === "%") {
    display.value = firstNumber % secondNumber;
  } else if (selectedOperator === "/") {
    display.value = firstNumber / secondNumber;
  }
});

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return "Error"; // Evita división por 0
  return a / b;
}

function operate(operator, a, b) {
  a = parseFloat(a);
  b = parseFloat(b);

  switch (operator) {
    case "+": return add(a, b);
    case "-": return subtract(a, b);
    case "*": return multiply(a, b);
    case "/": return divide(a, b);
    default: return null;
  }
}

let currentInput = "";
let firstOperand = "";
let secondOperand = "";
let currentOperator = null;
let shouldResetScreen = false;

const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const equalButton = document.querySelector(".equal");

numberButtons.forEach(button =>
  button.addEventListener("click", () => appendNumber(button.textContent))
);

operatorButtons.forEach(button =>
  button.addEventListener("click", () => handleOperator(button.dataset.op))
);

equalButton.addEventListener("click", evaluate);

function appendNumber(num) {
  if (display.textContent === "0" || shouldResetScreen) {
    resetScreen();
  }
  if (num === "." && display.textContent.includes(".")) return;
  display.textContent += num;
}

function resetScreen() {
  display.textContent = "";
  shouldResetScreen = false;
}

function handleOperator(op) {
  if (op === "clear") {
    clear();
    return;
  }

  if (op === "backspace") {
    display.textContent = display.textContent.slice(0, -1) || "0";
    return;
  }

  if (currentOperator !== null) evaluate();

  firstOperand = display.textContent;
  currentOperator = op;
  shouldResetScreen = true;
}

function evaluate() {
  if (currentOperator === null || shouldResetScreen) return;
  secondOperand = display.textContent;
  const result = operate(currentOperator, firstOperand, secondOperand);
  display.textContent = Math.round(result * 100) / 100;
  currentOperator = null;
}

function clear() {
  display.textContent = "0";
  firstOperand = "";
  secondOperand = "";
  currentOperator = null;
  shouldResetScreen = false;
}
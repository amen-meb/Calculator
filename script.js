const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const decimalButton = document.getElementById("decimal");
const clearButton = document.getElementById("clear");
const deleteButton = document.getElementById("delete");
const equalsButton = document.getElementById("equals");
const openBracket = document.getElementById("opBracket");
const closeBracket = document.getElementById("clBracket");

let currentInput = "";

// ---------- Update Display ----------
function updateDisplay() {
    display.textContent = currentInput || "0";
}

// ---------- Add Number ----------
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentInput += button.dataset.number;
        updateDisplay();
    });
});

// ---------- Add Operator ----------
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        const operator = button.dataset.operator;
        const lastChar = currentInput.slice(-1);

        // Prevent starting with an operator (except minus)
        if (currentInput === "" && operator !== "-") return;

        // Prevent two operators in a row (replace the last one instead)
        if ("+-*/".includes(lastChar)) {
            // If they type * then +, it changes the * to +
            currentInput = currentInput.slice(0, -1) + operator;
            updateDisplay();
            return;
        }

        currentInput += operator;
        updateDisplay();
    });
});

// ---------- Decimal ----------
decimalButton.addEventListener("click", () => {
    const parts = currentInput.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];

    // Prevent multiple decimals in one number
    if (lastPart.includes(".")) return;

    currentInput += ".";
    updateDisplay();
});

// ---------- Brackets ----------
openBracket.addEventListener("click", () => {
    currentInput += "(";
    updateDisplay();
});

closeBracket.addEventListener("click", () => {
    // Count how many open and close brackets exist
    const openCount = (currentInput.match(/\(/g) || []).length;
    const closeCount = (currentInput.match(/\)/g) || []).length;

    // Prevent closing bracket if there isn't a matching open bracket
    if (openCount <= closeCount) return;

    // Prevent empty brackets like "()"
    const lastChar = currentInput.slice(-1);
    if (lastChar === "(") return; 

    currentInput += ")";
    updateDisplay();
});

// ---------- Clear ----------
clearButton.addEventListener("click", () => {
    currentInput = "";
    updateDisplay();
});

// ---------- Delete ----------
deleteButton.addEventListener("click", () => {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
});

// ---------- Calculate ----------
equalsButton.addEventListener("click", () => {
    try {
        currentInput = Function('"use strict";return (' + currentInput + ')')().toString();
    } catch {
        currentInput = "";
        display.textContent = "Error";
        return;
    }
    updateDisplay();
});

// ---------- Dark Mode Toggle ----------
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    
    // Change button text based on theme
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});
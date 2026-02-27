# Odin Project Calculator 🧮

A fully functional web-based calculator built as part of the **Foundations Curriculum** for [The Odin Project](https://www.theodinproject.com/).

This project combines everything learned in the Foundations course, including:

- DOM manipulation  
- CSS Grid & Flexbox layout  
- JavaScript functions  
- Application state management  
- Input validation and edge case handling  
- Building calculation logic **without using `eval()` or `new Function()`**

---

## 📸 Screenshot

![Calculator Screenshot](./Calculator.jpg)  
<!-- Ensure screenshot.png is inside your project folder -->

---

## ✨ Features

### 🔢 Core Arithmetic Operations
- Addition
- Subtraction
- Multiplication
- Division
- Chained operations (e.g., `12 + 7 - 1 = 18`)

### 🧠 Smart Calculation Logic
- Evaluates only one pair of numbers at a time
- Automatically calculates when a new operator is pressed
- Uses previous result as the next first operand
- Starts a new calculation when typing a number after a result

### 🛡 Input Validation
- Prevents multiple operators in a row (e.g., `+++`)
- Prevents starting with invalid operators (except `-`)
- Prevents multiple decimals in one number
- Prevents evaluating incomplete expressions
- Handles divide-by-zero safely with an error message

### ⌫ Utility Controls
- **AC (All Clear)** – Resets calculator completely  
- **DEL (Backspace)** – Removes last input  
- **Parentheses Support** – Allows complex expressions  



## 🧩 How It Works

The calculator stores:

- `firstNumber`
- `operator`
- `secondNumber`

When the user presses `=` or another operator:

```javascript
operate(operator, firstNumber, secondNumber);
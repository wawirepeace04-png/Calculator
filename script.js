

const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");

const clearButton = document.querySelector('[data-action="clear"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const percentButton = document.querySelector('[data-action="percent"]');
const equalsButton = document.querySelector('[data-action="calculate"]');

const historyToggle = document.getElementById("history-toggle");
const historyPanel = document.getElementById("history-panel");
const historyList = document.getElementById("history-list");
const clearHistoryButton = document.getElementById("clear-history");



// 2. CALCULATOR VARIABLES


let current = "0";
let previous = "";
let operator = null;
let shouldReset = false;

// 3. MATHEMATICAL FUNCTIONS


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
    if (b === 0) {
        return "Error";
    }

    return a / b;
}


// CALCULATE FUNCTION
function calculate(a, b, operator) {

    switch (operator) {

        case "+":
            return add(a, b);

        case "-":
            return subtract(a, b);

        case "*":
            return multiply(a, b);

        case "/":
            return divide(a, b);

        default:
            return b;
    }
}

// UPDATE DISPLAY

function updateDisplay() {

    currentOperand.textContent = current;

    previousOperand.textContent = operator
        ? `${previous} ${operator}`
        : "";
}


// NUMBERS TO DISPLAY


function appendNumber(number) {

    if (current === "Error") {
        current = "0";
    }

    if (shouldReset) {
        current = number === "." ? "0." : number;
        shouldReset = false;
        updateDisplay();
        return;
    }

    if (number === "." && current.includes(".")) {
        return;
    }

    if (current === "0" && number !== ".") {
        current = number;
    } else {
        current += number;
    }

    updateDisplay
}

// OPERATION


function chooseOperation(selectedOperator) {

    if (current === "Error") return;

    if (operator !== null && !shouldReset) {
        calculateResult();
    }

    previous = current;
    operator = selectedOperator;
    shouldReset = true;

    updateDisplay();
}



// CALCULATE RESULT


function calculateResult() {

    if (operator === null || shouldReset) return;

    const first = Number(previous);
    const second = Number(current);

    const expression = `${first} ${operator} ${second}`;

    let result = calculate(first, second, operator);

    if (result === "Error" || !Number.isFinite(result)) {
        result = "Error";
    } else {
        result = Number(result.toPrecision(12)).toString();
    }

    current = String(result);

    // Add calculation to history
    addToHistory(expression, current);

    previous = "";
    operator = null;
    shouldReset = true;

    updateDisplay();
}



// 9. CLEAR CALCULATOR


function clearCalculator() {

    current = "0";
    previous = "";
    operator = null;
    shouldReset = false;

    updateDisplay();
}



// 10. DELETE LAST NUMBER


function deleteNumber() {

    if (current === "Error") {
        current = "0";
    } else if (shouldReset) {
        return;
    } else {
        current = current.slice(0, -1) || "0";
    }

    updateDisplay();
}



// 11. PERCENTAGE FUNCTION

function calculatePercentage() {

    if (current === "Error") return;

    const value = Number(current);
    const base = Number(previous);

    let result;

    if (operator === "+" || operator === "-") {

        result = base * (value / 100);

    } else if (operator === "*") {

        result = value / 100;

    } else if (operator === "/") {

        result = value / 100;

    } else {

        result = value / 100;
    }

    current = String(Number(result.toPrecision(12)));
    updateDisplay();
}



// 12. CALCULATION HISTORY

function addToHistory(expression, result) {

    if (result === "Error") return;

    const item = document.createElement("li");

    item.textContent = `${expression} = ${result}`;

    historyList.prepend(item);

    // Keep only the last 10 calculations
    while (historyList.children.length > 10) {
        historyList.removeChild(historyList.lastChild);
    }

    const emptyMessage = historyList.querySelector(".empty-history");

    if (emptyMessage) {
        emptyMessage.remove();
    }
}


// Show or hide history
historyToggle.addEventListener("click", () => {

    historyPanel.classList.toggle("hidden");

});


// Clear history
clearHistoryButton.addEventListener("click", () => {

    historyList.innerHTML =
        '<li class="empty-history">No calculations yet.</li>';

});



// 13. BUTTON EVENT LISTENERS

numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        appendNumber(button.textContent);

    });

});


operationButtons.forEach(button => {

    button.addEventListener("click", () => {

        chooseOperation(button.dataset.operation);

    });

});


clearButton.addEventListener("click", clearCalculator);

deleteButton.addEventListener("click", deleteNumber);

percentButton.addEventListener("click", calculatePercentage);

equalsButton.addEventListener("click", calculateResult);



// 14. KEYBOARD SUPPORT


document.addEventListener("keydown", event => {

    if (/^[0-9.]$/.test(event.key)) {
        appendNumber(event.key);
    }

    if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperation(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculateResult();
    }

    if (event.key === "Backspace") {
        deleteNumber();
    }

    if (event.key === "Escape") {
        clearCalculator();
    }

    if (event.key === "%") {
        calculatePercentage();
    }

});


// Initial display
updateDisplay();

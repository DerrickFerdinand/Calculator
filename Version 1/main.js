const button = document.querySelector(".calc-btn");
const screen = document.querySelector(".screen");

let virtual = "0";
let expression = "";
let justCalculated = false;
let isNewNumber = false;

button.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") return;
    handleButtonClick(event.target.innerText);
});

function updateScreen() {
    if (justCalculated || expression === "") {
        screen.innerText = virtual;
    } else if (isNewNumber) {
        screen.innerText = expression.trim();
    } else {
        screen.innerText = expression + virtual;
    }
    screen.scrollLeft = justCalculated ? 0 : screen.scrollWidth;
}

function handleButtonClick(value) {
    if (!isNaN(value)) {
        handleNumber(value);
    } else if (value === ".") {
        addDecimal();
    } else {
        handleOps(value);
    }
    updateScreen();
}

function handleNumber(num) {
    if (justCalculated) {
        virtual = num;
        expression = "";
        justCalculated = false;
        isNewNumber = false;
        return;
    }
    if (virtual === "0" || isNewNumber) {
        virtual = num;
        isNewNumber = false;
    } else {
        virtual = virtual + num;
    }
}

function addDecimal() {
    if (justCalculated) {
        virtual = "0.";
        expression = "";
        justCalculated = false;
        isNewNumber = false;
        return;
    }
    if (isNewNumber) {
        virtual = "0.";
        isNewNumber = false;
        return;
    }
    if (!virtual.includes(".")) {
        virtual = virtual + ".";
    }
}

function handleOps(op) {
    if (op === "C") {
        virtual = "0";
        expression = "";
        justCalculated = false;
        isNewNumber = false;
    } else if (op === "←") {
        backspace();
    } else if (op === "%") {
        let num = parseFloat(virtual);
        if (!isNaN(num)) {
            virtual = String(num / 100);
            isNewNumber = false;
        }
    } else if (op === "=") {
        if (expression === "") return;
        let fullExpression = expression + virtual;
        virtual = calculatePEMDAS(fullExpression);
        expression = "";
        justCalculated = true;
        isNewNumber = false;
    } else {
        handleOperatorInput(op);
    }
}

function backspace() {
    if (justCalculated) return;
    if (!isNewNumber && virtual !== "0") {
        virtual.length === 1 ? ((virtual = "0"), (isNewNumber = expression.length > 0 ? true : false)) : (virtual = virtual.slice(0, -1));
        return;
    }
    if (expression.length > 0) {
        let parts = expression.split(/([+−×÷])/).filter(Boolean);
        parts.pop();
        if (parts.length === 0) {
            expression = "";
            virtual = "0";
        } else {
            virtual = parts.pop();
            expression = parts.join("");
        }
        isNewNumber = false;
    }
}

function handleOperatorInput(op) {
    if (justCalculated) {
        expression = virtual + op;
        virtual = "0";
        justCalculated = false;
        isNewNumber = true;
        return;
    }
    if (!isNewNumber) {
        expression = expression + virtual + op;
    } else {
        expression = expression.slice(0, -1) + op;
    }
    virtual = "0";
    isNewNumber = true;
}

function calculatePEMDAS(expr) {
    let tokens = expr.split(/([+−×÷])/).filter(Boolean);
    let afterMulDiv = [];
    let i = 0;
    while (i < tokens.length) {
        let token = tokens[i];
        if (token === "×" || token === "÷") {
            let left = parseFloat(afterMulDiv.pop());
            let right = parseFloat(tokens[i + 1]);
            if (token === "÷") {
                if (right === 0) return "Error";
                afterMulDiv.push(String(left / right));
            } else {
                afterMulDiv.push(String(left * right));
            }
            i += 2;
        } else {
            afterMulDiv.push(token);
            i += 1;
        }
    }
    let result = parseFloat(afterMulDiv[0]);
    let j = 1;
    while (j < afterMulDiv.length) {
        let op = afterMulDiv[j];
        let nextNum = parseFloat(afterMulDiv[j + 1]);
        if (op === "+") {
            result = result + nextNum;
        } else if (op === "−") {
            result = result - nextNum;
        }
        j += 2;
    }
    if (isNaN(result) || !isFinite(result)) return "Error";
    if (!Number.isInteger(result)) {
        result = Number(result.toFixed(8));
    }
    return String(result);
}

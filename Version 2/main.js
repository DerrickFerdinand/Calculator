const screen = document.getElementById("screen");

function appendToScreen(input) {
    screen.value += input;
}

function backspace() {
    screen.value = screen.value.slice(0, -1);
}

function clearScreen() {
    screen.value = "";
}

function calculate() {
    try {
        let operators = screen.value.replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/%/g, "/100");
        screen.value = eval(operators);
    } catch (error) {
        screen.value = "Error";
    }
}

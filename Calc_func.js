let display = document.getElementById('display');
let currentOperation = null;
let firstOperand = null;
let resultDisplayed = false; // Nueva variable para controlar cuándo se muestra un resultado

function appendNumber(number) {
    if (resultDisplayed) {
        display.value = '';
        resultDisplayed = false;
    }

    if (number === '.' && display.value.includes('.')) return;

    display.value += number;
}

function setOperation(operation) {
    if (firstOperand === null) {
        firstOperand = parseFloat(display.value) || 0;
    } else if (currentOperation) {
        calculateResult();
    }
    
    currentOperation = operation;
    display.value = '';
}

function calculateResult() {
    let secondOperand = parseFloat(display.value) || 0;
    let result = firstOperand;

    switch (currentOperation) {
        case '+':
            result += secondOperand;
            break;
        case '-':
            result -= secondOperand;
            break;
        case '*':
            result *= secondOperand;
            break;
        case '/':
            if (secondOperand !== 0) {
                result /= secondOperand;
            } else {
                alert("Error: División por cero");
                clearDisplay();
                return;
            }
            break;
        default:
            result = firstOperand !== null ? firstOperand : secondOperand;
            break;
    }

    display.value = result;
    firstOperand = result; 
    currentOperation = null; 
    resultDisplayed = true;
}

function clearDisplay() {
    display.value = '';
    currentOperation = null;
    firstOperand = null;
    resultDisplayed = false;
}

function clearNumber() {
    display.value = display.value.slice(0, -1);
}

function clearOperant() {
    if (currentOperation === null) {
        // Si no hay operación activa, borra el primer operando
        firstOperand = null;
        display.value = '';
    } else {
        // Si hay una operación activa, borra el segundo operando
        display.value = '';
    }
}

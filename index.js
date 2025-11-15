let currentInput = '';
let displayValue = '0';

function updateDisplay() {
    document.getElementById('input').textContent = currentInput;
    document.getElementById('result').textContent = displayValue;
}

function appendNumber(num) {
    if (num === '.' && currentInput.includes('.')) {
        const parts = currentInput.split(/[\+\-\*\/]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes('.')) {
            return;
        }
    }

    currentInput += num;
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === '') return;

    const lastChar = currentInput[currentInput.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + op;
    } else {
        currentInput += op;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    displayValue = '0';
    updateDisplay();
}

function calculate() {
    if (currentInput === '') return;

    try {
        let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
        let result = 0;
        let numbers = [];
        let operators = [];
        let currentNumber = '';

        for (let i = 0; i < expression.length; i++) {
            const char = expression[i];

            if (['+', '-', '*', '/'].includes(char) && currentNumber !== '') {
                numbers.push(parseFloat(currentNumber));
                operators.push(char);
                currentNumber = '';
            } else {
                currentNumber += char;
            }
        }

        if (currentNumber !== '') {
            numbers.push(parseFloat(currentNumber));
        }

        if (numbers.length === 0) return;

        result = numbers[0];

        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === '*') {
                numbers[i + 1] = numbers[i] * numbers[i + 1];
                numbers[i] = 0;
                operators[i] = '+';
            } else if (operators[i] === '/') {
                if (numbers[i + 1] === 0) {
                    displayValue = 'Error';
                    updateDisplay();
                    return;
                }
                numbers[i + 1] = numbers[i] / numbers[i + 1];
                numbers[i] = 0;
                operators[i] = '+';
            }
        }

        result = numbers[0];
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === '+') {
                result += numbers[i + 1];
            } else if (operators[i] === '-') {
                result -= numbers[i + 1];
            }
        }

        displayValue = Math.round(result * 100000000) / 100000000;
        displayValue = displayValue.toString();
        currentInput = displayValue;
        updateDisplay();
    } catch (e) {
        displayValue = 'Error';
        updateDisplay();
    }
}

updateDisplay();
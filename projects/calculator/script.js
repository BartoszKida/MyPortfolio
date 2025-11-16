// script.js

class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
        this.history = this.loadHistory();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
    }

    delete() {
        if (this.currentOperand === '0') return;
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }
        
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    alert('Cannot divide by zero!');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        const operatorSymbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };
        
        const expression = `${this.formatNumber(prev)} ${operatorSymbols[this.operation]} ${this.formatNumber(current)}`;
        this.addToHistory(expression, computation);
        
        this.currentOperand = this.roundNumber(computation).toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }

    roundNumber(num) {
        return Math.round(num * 100000000) / 100000000;
    }

    formatNumber(num) {
        const stringNum = num.toString();
        if (stringNum.length > 10) {
            return parseFloat(num.toPrecision(8));
        }
        return num;
    }

    percentage() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const expression = `${current}%`;
        const result = current / 100;
        this.addToHistory(expression, result);
        this.currentOperand = result.toString();
        this.shouldResetScreen = true;
    }

    scientificFunction(func) {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) && func !== 'pi' && func !== 'e') return;
        
        let result;
        let expression;
        
        switch(func) {
            case 'sin':
                result = Math.sin(current * Math.PI / 180);
                expression = `sin(${this.formatNumber(current)}°)`;
                break;
            case 'cos':
                result = Math.cos(current * Math.PI / 180);
                expression = `cos(${this.formatNumber(current)}°)`;
                break;
            case 'tan':
                result = Math.tan(current * Math.PI / 180);
                expression = `tan(${this.formatNumber(current)}°)`;
                break;
            case 'log':
                if (current <= 0) {
                    alert('Logarithm of non-positive number is undefined!');
                    return;
                }
                result = Math.log10(current);
                expression = `log(${this.formatNumber(current)})`;
                break;
            case 'sqrt':
                if (current < 0) {
                    alert('Square root of negative number is not real!');
                    return;
                }
                result = Math.sqrt(current);
                expression = `√${this.formatNumber(current)}`;
                break;
            case 'pow':
                result = Math.pow(current, 2);
                expression = `${this.formatNumber(current)}²`;
                break;
            case 'pi':
                result = Math.PI;
                expression = 'π';
                break;
            case 'e':
                result = Math.E;
                expression = 'e';
                break;
            default:
                return;
        }
        
        this.addToHistory(expression, result);
        this.currentOperand = this.roundNumber(result).toString();
        this.shouldResetScreen = true;
    }

    addToHistory(expression, result) {
        const historyItem = {
            expression: expression,
            result: this.roundNumber(result),
            timestamp: new Date().getTime()
        };
        
        this.history.unshift(historyItem);
        if (this.history.length > 50) {
            this.history.pop();
        }
        
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    saveHistory() {
        localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
    }

    loadHistory() {
        const saved = localStorage.getItem('calculatorHistory');
        return saved ? JSON.parse(saved) : [];
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('historyList');
        
        if (this.history.length === 0) {
            historyList.innerHTML = `
                <div class="empty-history">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                        <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    <p>No calculations yet</p>
                </div>
            `;
            return;
        }
        
        historyList.innerHTML = this.history.map(item => `
            <div class="history-item" data-result="${item.result}">
                <div class="history-expression">${item.expression}</div>
                <div class="history-result">= ${this.getDisplayNumber(item.result)}</div>
            </div>
        `).join('');
        
        // Add click event to history items
        document.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', () => {
                this.currentOperand = item.dataset.result;
                this.shouldResetScreen = true;
                this.updateDisplay();
            });
        });
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.textContent = this.getDisplayNumber(this.currentOperand);
        
        if (this.operation != null) {
            const operatorSymbols = {
                '+': '+',
                '-': '−',
                '*': '×',
                '/': '÷'
            };
            this.previousOperandElement.textContent = 
                `${this.getDisplayNumber(this.previousOperand)} ${operatorSymbols[this.operation]}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
    }
}

// Initialize calculator
const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');
const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Number buttons
document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
        calculator.updateDisplay();
    });
});

// Operator buttons
document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.dataset.operator);
        calculator.updateDisplay();
    });
});

// Action buttons
document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => {
        switch(button.dataset.action) {
            case 'clear':
                calculator.clear();
                break;
            case 'delete':
                calculator.delete();
                break;
            case 'equals':
                calculator.compute();
                break;
            case 'percent':
                calculator.percentage();
                break;
        }
        calculator.updateDisplay();
    });
});

// Scientific function buttons
document.querySelectorAll('[data-function]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.scientificFunction(button.dataset.function);
        calculator.updateDisplay();
    });
});

// Mode toggle
const modeButtons = document.querySelectorAll('.mode-btn');
const advancedButtons = document.getElementById('advancedButtons');

modeButtons.forEach(button => {
    button.addEventListener('click', () => {
        modeButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        if (button.dataset.mode === 'scientific') {
            advancedButtons.classList.add('active');
        } else {
            advancedButtons.classList.remove('active');
        }
    });
});

// Clear history button
document.getElementById('clearHistory').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all history?')) {
        calculator.clearHistory();
    }
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        calculator.appendNumber(e.key);
        calculator.updateDisplay();
    }
    
    if (e.key === '.') {
        calculator.appendNumber('.');
        calculator.updateDisplay();
    }
    
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        calculator.chooseOperation(e.key);
        calculator.updateDisplay();
    }
    
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
        calculator.updateDisplay();
    }
    
    if (e.key === 'Backspace') {
        e.preventDefault();
        calculator.delete();
        calculator.updateDisplay();
    }
    
    if (e.key === 'Escape') {
        calculator.clear();
        calculator.updateDisplay();
    }
    
    if (e.key === '%') {
        calculator.percentage();
        calculator.updateDisplay();
    }
});

// Initialize display and history
calculator.updateDisplay();
calculator.updateHistoryDisplay();

// Add visual feedback for button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
    });
});
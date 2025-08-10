const display = document.getElementById("display");
let currentInput = "";

function appendNumber(num) {
  if (num === '.' && currentInput.includes('.') && /(\.\d*)$/.test(currentInput)) return;
  currentInput += num;
  updateDisplay();
}

function appendOperator(op) {
  if (currentInput === '') return;
  const lastChar = currentInput.slice(-1);
  if (['+', '-', '*', '/', '%'].includes(lastChar)) {
    currentInput = currentInput.slice(0, -1);
  }
  currentInput += op;
  updateDisplay();
}

function clearDisplay() {
  currentInput = '';
  updateDisplay('0');
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  updateDisplay(currentInput || '0');
}

function calculateResult() {
  try {
    currentInput = eval(currentInput.replace('%', '/100')).toString();
    updateDisplay();
  } catch {
    updateDisplay('Error');
    currentInput = '';
  }
}

function updateDisplay(value = currentInput) {
  display.textContent = value;
}

// BONUS: Keyboard Support
document.addEventListener("keydown", (e) => {
  const key = e.key;
  if (!isNaN(key) || key === '.') {
    appendNumber(key);
  } else if (['+', '-', '*', '/', '%'].includes(key)) {
    appendOperator(key);
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    calculateResult();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key.toLowerCase() === 'c') {
    clearDisplay();
  }
});

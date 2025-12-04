// ===== CALCULATOR STATE =====
const calculationHistory = []; // stores all calculation objects

// ===== HISTORY HELPER =====
function addToHistory(operand1, operand2, operator, result) {
  const calculationRecord = {
    operand1,
    operand2,
    operator,
    result
  };
  calculationHistory.push(calculationRecord);
}

// ===== ARITHMETIC FUNCTIONS =====
function add(a, b) {
  const result = a + b;
  addToHistory(a, b, '+', result);
  return result;
}

function subtract(a, b) {
  const result = a - b;
  addToHistory(a, b, '-', result);
  return result;
}

function multiply(a, b) {
  const result = a * b;
  addToHistory(a, b, '*', result);
  return result;
}

function divide(a, b) {
  if (b === 0) {
    console.log('Error: Cannot divide by zero');
    return null;
  }
  const result = a / b;
  addToHistory(a, b, '/', result);
  return result;
}

// ===== DISPLAY HISTORY =====
function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log('No calculations in history yet.');
    return;
  }

  console.log('=== Calculation History ===');
  calculationHistory.forEach((item, index) => {
    console.log(
      `${index + 1}: ${item.operand1} ${item.operator} ${item.operand2} = ${item.result}`
    );
  });
}
